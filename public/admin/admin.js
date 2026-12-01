/* ==========================================================================
   FoGGy Store — Admin Panel Controller (Orders + Products + Promos + Settings)
   Secured via Cloudflare Pages Functions (/api/auth/* & /api/admin/*)
   ========================================================================== */

(() => {
  'use strict';

  const STATUS_LABELS = {
    pending_payment: 'Oczekuje na płatność',
    paid: 'Opłacone',
    processing: 'W realizacji',
    shipped: 'Wysłane',
    cancelled: 'Anulowane'
  };

  const state = {
    authenticated: false,
    tab: 'dashboard', // 'dashboard' | 'orders' | 'products' | 'promos' | 'integrations'
    filterStatus: 'all',
    search: '',
    orders: [],
    stats: { totalOrders: 0, revenuePln: 0, pendingCount: 0, shippedCount: 0 },
    integrations: { kvBound: false, p24: { configured: false, sandbox: true }, furgonetka: { configured: false, sandbox: true } },
    storeConfig: {
      settings: { freeShippingPln: 350, eurRate: 4.25 },
      products: [],
      promos: []
    },
    selectedOrderId: null,
    editingProduct: null, // draft object when editing/adding a product
    editingIsNew: false,
    saving: false,
    notice: null
  };

  const app = document.getElementById('app');

  async function api(url, opts = {}) {
    const res = await fetch(url, {
      ...opts,
      headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
      credentials: 'same-origin'
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtDate(iso) {
    try {
      return new Date(iso).toLocaleString('pl-PL', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return iso;
    }
  }

  // Compress uploaded local photo into lightweight WebP/JPEG data URL (fits comfortably in Cloudflare KV)
  function compressImageFile(file, maxDim = 1100, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Nie udało się odczytać pliku obrazu.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Nieprawidłowy plik obrazu.'));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const scale = maxDim / Math.max(width, height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const isPngLike = file.type === 'image/png' || file.type === 'image/webp';
          let dataUrl = canvas.toDataURL(isPngLike ? 'image/webp' : 'image/jpeg', quality);
          if (!dataUrl.startsWith('data:image/')) {
            dataUrl = canvas.toDataURL('image/jpeg', quality);
          }
          resolve(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ── Check Session on Load ───────────────────────────────────────────────
  async function boot() {
    const auth = await api('/api/auth/me');
    if (auth.ok && auth.data.authenticated) {
      state.authenticated = true;
      await loadAdminData();
    } else {
      state.authenticated = false;
      renderLogin();
    }
  }

  async function loadAdminData() {
    const [ordersRes, storeRes] = await Promise.all([
      api('/api/admin/orders'),
      api('/api/admin/store')
    ]);

    if (ordersRes.status === 401 || storeRes.status === 401) {
      state.authenticated = false;
      renderLogin();
      return;
    }

    if (ordersRes.ok) {
      state.orders = ordersRes.data.orders || [];
      state.stats = ordersRes.data.stats || state.stats;
      state.integrations = ordersRes.data.integrations || state.integrations;
    }
    if (storeRes.ok && storeRes.data.config) {
      state.storeConfig = storeRes.data.config;
    }
    renderAdmin();
  }

  async function persistStoreConfig(nextConfig, successMsg) {
    state.saving = true;
    renderAdmin();
    const res = await api('/api/admin/store', {
      method: 'PUT',
      body: JSON.stringify(nextConfig)
    });
    state.saving = false;
    if (res.status === 401) {
      state.authenticated = false;
      renderLogin('Sesja wygasła. Zaloguj się ponownie.');
      return false;
    }
    if (!res.ok) {
      state.notice = { type: 'error', text: res.data?.error || 'Błąd zapisu zmian.' };
      renderAdmin();
      return false;
    }
    state.storeConfig = res.data.config;
    state.notice = { type: 'success', text: successMsg };
    renderAdmin();
    return true;
  }

  // ── WP-Login Screen ─────────────────────────────────────────────────────
  function renderLogin(errorMsg = '') {
    app.innerHTML = `
      <div class="wp-login-wrap">
        <div class="wp-login-brand">
          <div class="wp-login-logo">
            <svg viewBox="0 0 546 381"><path d="M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z"/></svg>
          </div>
          <div class="wp-login-title">FoGGy Store — Panel Administracyjny</div>
        </div>

        <form class="wp-login-card" id="wp-login-form">
          ${errorMsg ? `<div class="wp-notice error">${escapeHtml(errorMsg)}</div>` : ''}
          <div class="wp-field">
            <label for="admin-pass">Hasło administratora</label>
            <input type="password" id="admin-pass" required autofocus autocomplete="current-password" placeholder="Wpisz hasło...">
          </div>
          <button type="submit" class="wp-btn wp-btn-primary wp-btn-lg" style="width:100%;">Zaloguj się</button>
        </form>

        <div style="margin-top:16px;font-size:13px;">
          <a href="/store/">← Powrót do sklepu FoGGy</a>
        </div>
      </div>
    `;

    document.getElementById('wp-login-form').addEventListener('submit', async e => {
      e.preventDefault();
      const password = document.getElementById('admin-pass').value;
      const res = await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ password })
      });
      if (!res.ok) {
        renderLogin(res.data?.error || 'Nieprawidłowe hasło.');
        return;
      }
      state.authenticated = true;
      await loadAdminData();
    });
  }

  // ── Main WP-Admin Shell ─────────────────────────────────────────────────
  function renderAdmin() {
    const filteredOrders = state.orders.filter(o => {
      if (state.filterStatus !== 'all' && o.status !== state.filterStatus) return false;
      if (state.search.trim()) {
        const q = state.search.trim().toLowerCase();
        return (
          o.id.toLowerCase().includes(q) ||
          o.customer?.name?.toLowerCase().includes(q) ||
          o.customer?.email?.toLowerCase().includes(q) ||
          (o.delivery?.destination || '').toLowerCase().includes(q)
        );
      }
      return true;
    });

    const prodsCount = (state.storeConfig.products || []).length;
    const promosCount = (state.storeConfig.promos || []).length;

    app.innerHTML = `
      <div class="wp-admin-bar">
        <div class="wp-bar-left">
          <strong>FoGGy Store</strong>
          <a href="/store/" target="_blank" rel="noopener">Odwiedź sklep ↗</a>
        </div>
        <div class="wp-bar-right">
          <span>Zalogowano jako: <strong>Administrator</strong></span>
          <button type="button" id="wp-logout-btn">Wyloguj się</button>
        </div>
      </div>

      <div class="wp-layout">
        <aside class="wp-sidebar" aria-label="Menu panelu">
          <button type="button" class="wp-nav-item${state.tab === 'dashboard' ? ' active' : ''}" data-tab="dashboard">Kokpit</button>
          <button type="button" class="wp-nav-item${state.tab === 'orders' ? ' active' : ''}" data-tab="orders">Zamówienia <span>(${state.orders.length})</span></button>
          <button type="button" class="wp-nav-item${state.tab === 'products' ? ' active' : ''}" data-tab="products">Produkty <span>(${prodsCount})</span></button>
          <button type="button" class="wp-nav-item${state.tab === 'promos' ? ' active' : ''}" data-tab="promos">Kody rabatowe <span>(${promosCount})</span></button>
          <button type="button" class="wp-nav-item${state.tab === 'integrations' ? ' active' : ''}" data-tab="integrations">Integracje</button>
        </aside>

        <main class="wp-main">
          ${!state.integrations.kvBound ? `
            <div class="wp-notice warn" style="margin-bottom:16px;">
              <strong>Uwaga (pamięć tymczasowa):</strong> Namespace <code>FOGGY_KV</code> nie jest jeszcze podpięty w Cloudflare Pages. Zmiany działają natychmiast, ale aby przetrwały restarty serwera, podepnij KV w <em>Cloudflare Dashboard → Workers &amp; Pages → playtest-foggy-dj → Settings → Bindings → Add → KV Namespace</em> (nazwa zmiennej: <code>FOGGY_KV</code>).
            </div>
          ` : ''}
          ${state.notice ? `<div class="wp-notice ${state.notice.type}" style="margin-bottom:16px;">${escapeHtml(state.notice.text)}</div>` : ''}
          ${renderTabContent(filteredOrders)}
        </main>
      </div>

      <div class="wp-modal-backdrop${state.selectedOrderId ? ' open' : ''}" id="order-modal-backdrop">
        <div class="wp-modal">${state.selectedOrderId ? renderOrderModal(state.selectedOrderId) : ''}</div>
      </div>

      <div class="wp-modal-backdrop${state.editingProduct ? ' open' : ''}" id="product-modal-backdrop">
        <div class="wp-modal wp-modal-wide">${state.editingProduct ? renderProductEditorModal(state.editingProduct) : ''}</div>
      </div>
    `;

    bindAdminEvents();
  }

  function renderTabContent(filteredOrders) {
    if (state.tab === 'dashboard') {
      const activePromos = (state.storeConfig.promos || []).filter(p => p.active !== false).length;
      return `
        <div class="wp-page-header">
          <h1 class="wp-page-title">Kokpit</h1>
          <button type="button" class="wp-btn" id="refresh-data-btn">Odśwież dane</button>
        </div>

        <div class="wp-stats-row">
          <div class="wp-postbox">
            <div class="wp-postbox-head">Przychód brutto</div>
            <div class="wp-postbox-body">
              <div class="wp-stat-val">${state.stats.revenuePln} PLN</div>
              <div class="wp-stat-sub">Suma opłaconych i nowych zamówień</div>
            </div>
          </div>
          <div class="wp-postbox">
            <div class="wp-postbox-head">Wszystkie zamówienia</div>
            <div class="wp-postbox-body">
              <div class="wp-stat-val">${state.stats.totalOrders}</div>
              <div class="wp-stat-sub">${(state.storeConfig.products || []).length} produktów w katalogu</div>
            </div>
          </div>
          <div class="wp-postbox">
            <div class="wp-postbox-head">Do spakowania</div>
            <div class="wp-postbox-body">
              <div class="wp-stat-val">${state.stats.pendingCount}</div>
              <div class="wp-stat-sub">Wymagają nadania paczki</div>
            </div>
          </div>
          <div class="wp-postbox">
            <div class="wp-postbox-head">Aktywne kody rabatowe</div>
            <div class="wp-postbox-body">
              <div class="wp-stat-val">${activePromos}</div>
              <div class="wp-stat-sub">Wysłanych zamówień: ${state.stats.shippedCount}</div>
            </div>
          </div>
        </div>

        <div class="wp-postbox">
          <div class="wp-postbox-head">
            <span>Ostatnie zamówienia</span>
            <button type="button" class="wp-btn" data-tab="orders">Zobacz wszystkie</button>
          </div>
          <div class="wp-table-wrap" style="border:none;">
            ${renderOrdersTable(state.orders.slice(0, 6))}
          </div>
        </div>
      `;
    }

    if (state.tab === 'orders') {
      const counts = {
        all: state.orders.length,
        pending_payment: state.orders.filter(o => o.status === 'pending_payment').length,
        paid: state.orders.filter(o => o.status === 'paid').length,
        shipped: state.orders.filter(o => o.status === 'shipped').length
      };
      return `
        <div class="wp-page-header">
          <h1 class="wp-page-title">Zamówienia</h1>
          <button type="button" class="wp-btn" id="refresh-data-btn">Odśwież</button>
        </div>

        <div class="wp-toolbar">
          <div class="wp-subsubsub">
            <button type="button" class="${state.filterStatus === 'all' ? 'active' : ''}" data-filter="all">Wszystkie (${counts.all})</button> |
            <button type="button" class="${state.filterStatus === 'pending_payment' ? 'active' : ''}" data-filter="pending_payment">Oczekujące (${counts.pending_payment})</button> |
            <button type="button" class="${state.filterStatus === 'paid' ? 'active' : ''}" data-filter="paid">Opłacone (${counts.paid})</button> |
            <button type="button" class="${state.filterStatus === 'shipped' ? 'active' : ''}" data-filter="shipped">Wysłane (${counts.shipped})</button>
          </div>

          <div class="wp-search-box">
            <input type="search" id="orders-search" value="${escapeHtml(state.search)}" placeholder="Szukaj ID, klienta, e-mail...">
          </div>
        </div>

        <div class="wp-table-wrap">
          ${renderOrdersTable(filteredOrders)}
        </div>
      `;
    }

    if (state.tab === 'products') {
      const products = state.storeConfig.products || [];
      return `
        <div class="wp-page-header">
          <h1 class="wp-page-title">Produkty</h1>
          <div style="display:flex;gap:8px;">
            <button type="button" class="wp-btn wp-btn-primary" id="add-product-btn">+ Dodaj produkt</button>
            <button type="button" class="wp-btn" id="refresh-data-btn">Odśwież</button>
          </div>
        </div>

        <div class="wp-table-wrap">
          <table class="wp-list-table">
            <thead>
              <tr>
                <th style="width:62px;">Zdjęcie</th>
                <th>SKU</th>
                <th>Tytuł i opis</th>
                <th>Cena</th>
                <th>Rozmiary</th>
                <th>Zdjęcia</th>
                <th>Status</th>
                <th>Akcje</th>
              </tr>
            </thead>
            <tbody>
              ${products.map((p, idx) => {
                const thumb = p.images && p.images.length > 0 ? p.images[0] : null;
                return `
                  <tr>
                    <td>
                      <div class="wp-prod-thumb">
                        ${thumb ? `<img src="${escapeHtml(thumb)}" alt="">` : '<span>3D / BG</span>'}
                      </div>
                    </td>
                    <td><code>${escapeHtml(p.sku)}</code></td>
                    <td>
                      <strong>${escapeHtml(p.pl?.cardName || p.sku)}</strong>
                      <div class="wp-muted-clip">${escapeHtml(p.pl?.desc || '')}</div>
                    </td>
                    <td><strong>${p.pricePln} PLN</strong></td>
                    <td>${escapeHtml((p.sizes || []).join(', '))}</td>
                    <td>${(p.images || []).length} szt.</td>
                    <td>
                      <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start;">
                        <span class="status-pill ${p.published !== false ? 'status-paid' : 'status-cancelled'}">${p.published !== false ? 'Opublikowany' : 'Ukryty'}</span>
                        <span class="status-pill ${p.inStock !== false ? 'status-shipped' : 'status-pending_payment'}">${p.inStock !== false ? 'Dostępny' : 'Wyprzedany'}</span>
                      </div>
                    </td>
                    <td>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="wp-btn wp-btn-primary" data-edit-product="${idx}">Edytuj</button>
                        ${products.length > 1 ? `<button type="button" class="wp-btn wp-btn-danger" data-delete-product="${idx}">Usuń</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    if (state.tab === 'promos') {
      const promos = state.storeConfig.promos || [];
      const settings = state.storeConfig.settings || { freeShippingPln: 350, eurRate: 4.25 };
      return `
        <div class="wp-page-header">
          <h1 class="wp-page-title">Kody rabatowe i ustawienia sklepu</h1>
        </div>

        <div class="wp-postbox" style="margin-bottom:20px;">
          <div class="wp-postbox-head">Dodaj nowy kod promocyjny</div>
          <div class="wp-postbox-body">
            <form id="add-promo-form" class="wp-inline-form">
              <div class="wp-field">
                <label for="new-promo-code">Kod (np. SUMMER20)</label>
                <input type="text" id="new-promo-code" required placeholder="DROP20" maxlength="32" style="text-transform:uppercase;">
              </div>
              <div class="wp-field" style="max-width:130px;">
                <label for="new-promo-pct">Zniżka (%)</label>
                <input type="number" id="new-promo-pct" required min="1" max="99" value="10">
              </div>
              <div class="wp-field" style="flex:1;min-width:180px;">
                <label for="new-promo-note">Opis / notatka</label>
                <input type="text" id="new-promo-note" placeholder="np. Promocja na start dropu">
              </div>
              <button type="submit" class="wp-btn wp-btn-primary wp-btn-lg" ${state.saving ? 'disabled' : ''}>+ Dodaj kod</button>
            </form>
          </div>
        </div>

        <div class="wp-table-wrap" style="margin-bottom:24px;">
          <table class="wp-list-table">
            <thead>
              <tr>
                <th>Kod</th>
                <th>Rabat</th>
                <th>Opis</th>
                <th>Status</th>
                <th>Akcje</th>
              </tr>
            </thead>
            <tbody>
              ${promos.length === 0
                ? '<tr><td colspan="5" style="text-align:center;color:#50575e;padding:22px;">Brak kodów rabatowych. Dodaj pierwszy kod powyżej.</td></tr>'
                : promos.map((pr, idx) => `
                  <tr>
                    <td><strong style="font-family:monospace;font-size:14px;">${escapeHtml(pr.code)}</strong></td>
                    <td><strong>−${pr.percent}%</strong></td>
                    <td>${escapeHtml(pr.note || '')}</td>
                    <td>
                      <span class="status-pill ${pr.active !== false ? 'status-paid' : 'status-cancelled'}">
                        ${pr.active !== false ? 'Aktywny' : 'Wyłączony'}
                      </span>
                    </td>
                    <td>
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="wp-btn" data-toggle-promo="${idx}">
                          ${pr.active !== false ? 'Wyłącz' : 'Aktywuj'}
                        </button>
                        <button type="button" class="wp-btn wp-btn-danger" data-delete-promo="${idx}">Usuń</button>
                      </div>
                    </td>
                  </tr>
                `).join('')
              }
            </tbody>
          </table>
        </div>

        <div class="wp-postbox">
          <div class="wp-postbox-head">Ustawienia cen i darmowej dostawy</div>
          <div class="wp-postbox-body">
            <form id="store-settings-form" class="wp-inline-form">
              <div class="wp-field" style="max-width:220px;">
                <label for="set-free-ship">Próg darmowej dostawy (PLN)</label>
                <input type="number" id="set-free-ship" min="0" max="99999" value="${settings.freeShippingPln}">
              </div>
              <div class="wp-field" style="max-width:180px;">
                <label for="set-eur-rate">Przelicznik EUR (PLN / 1 EUR)</label>
                <input type="number" id="set-eur-rate" step="0.01" min="1" max="20" value="${settings.eurRate}">
              </div>
              <button type="submit" class="wp-btn wp-btn-primary wp-btn-lg" ${state.saving ? 'disabled' : ''}>Zapisz ustawienia</button>
            </form>
          </div>
        </div>
      `;
    }

    // Integrations Tab (Przelewy24 + Furgonetka.pl + KV)
    const p24 = state.integrations.p24;
    const frg = state.integrations.furgonetka;
    return `
      <div class="wp-page-header">
        <h1 class="wp-page-title">Integracje — Przelewy24 &amp; Furgonetka.pl</h1>
      </div>

      <div class="wp-detail-grid">
        <div class="wp-postbox">
          <div class="wp-postbox-head">
            <span>Przelewy24 (Płatności online)</span>
            <span class="status-pill ${p24.configured ? 'status-paid' : 'status-processing'}">${p24.configured ? 'Połączono' : 'Wymaga kluczy API'}</span>
          </div>
          <div class="wp-postbox-body" style="display:flex;flex-direction:column;gap:10px;">
            <p>Endpoint rejestracji transakcji <code>/api/orders</code> oraz webhook weryfikacji <code>/api/p24/verify</code> są aktywne.</p>
            <p><strong>Tryb:</strong> ${p24.sandbox ? 'Sandbox' : 'Produkcyjny'}</p>
            <p><strong>Wymagane zmienne w Cloudflare Pages:</strong><br><code>P24_MERCHANT_ID</code>, <code>P24_POS_ID</code>, <code>P24_CRC</code>, <code>P24_API_KEY</code></p>
          </div>
        </div>

        <div class="wp-postbox">
          <div class="wp-postbox-head">
            <span>Furgonetka.pl (InPost Paczkomat &amp; DPD)</span>
            <span class="status-pill ${frg.configured ? 'status-paid' : 'status-processing'}">${frg.configured ? 'Połączono' : 'Tryb podglądu etykiet'}</span>
          </div>
          <div class="wp-postbox-body" style="display:flex;flex-direction:column;gap:10px;">
            <p>Obsługiwane metody: InPost Paczkomat 24/7 oraz Kurier DPD.</p>
            <p><strong>Tryb:</strong> ${frg.sandbox ? 'Sandbox' : 'Produkcyjny'}</p>
            <p><strong>Wymagana zmienna w Cloudflare Pages:</strong><br><code>FURGONETKA_TOKEN</code></p>
          </div>
        </div>

        <div class="wp-postbox" style="grid-column:1 / -1;">
          <div class="wp-postbox-head">
            <span>Baza danych sklepu (Cloudflare KV)</span>
            <span class="status-pill ${state.integrations.kvBound ? 'status-paid' : 'status-processing'}">${state.integrations.kvBound ? 'KV Podpięte' : 'Pamięć tymczasowa (Worker)'}</span>
          </div>
          <div class="wp-postbox-body">
            <p>Aby zamówienia, produkty, zdjęcia i kody rabatowe zapisywały się w 100% trwale między restartami workera, podepnij w panelu Cloudflare Pages namespace KV pod nazwą zmiennej <code>FOGGY_KV</code> (<em>Settings → Bindings → Add → KV Namespace</em>).</p>
          </div>
        </div>
      </div>
    `;
  }

  function renderProductEditorModal(p) {
    const imgs = p.images || [];
    return `
      <div class="wp-modal-head">
        <h3>${state.editingIsNew ? 'Nowy produkt' : `Edycja produktu: ${escapeHtml(p.pl?.cardName || p.sku)}`}</h3>
        <button type="button" class="wp-btn" id="close-product-modal">Anuluj</button>
      </div>
      <form class="wp-modal-body" id="product-editor-form">
        <div class="wp-form-grid-3">
          <div class="wp-field">
            <label for="pe-sku">SKU (kod produktu)</label>
            <input type="text" id="pe-sku" required value="${escapeHtml(p.sku)}" placeholder="FG-CAP">
          </div>
          <div class="wp-field">
            <label for="pe-price">Cena (PLN)</label>
            <input type="number" id="pe-price" required min="1" max="99999" value="${p.pricePln}">
          </div>
          <div class="wp-field">
            <label for="pe-sizes">Rozmiary (po przecinku)</label>
            <input type="text" id="pe-sizes" required value="${escapeHtml((p.sizes || []).join(', '))}" placeholder="S, M, L, XL">
          </div>
        </div>

        <div class="wp-check-row">
          <label class="wp-check">
            <input type="checkbox" id="pe-published"${p.published !== false ? ' checked' : ''}>
            <span>Opublikowany (widoczny w sklepie)</span>
          </label>
          <label class="wp-check">
            <input type="checkbox" id="pe-instock"${p.inStock !== false ? ' checked' : ''}>
            <span>Dostępny (można kupić)</span>
          </label>
        </div>

        <div class="wp-detail-grid">
          <div class="wp-postbox">
            <div class="wp-postbox-head">Wersja Polska (PL)</div>
            <div class="wp-postbox-body wp-stack">
              <div class="wp-field">
                <label for="pe-pl-name">Tytuł produktu (PL)</label>
                <input type="text" id="pe-pl-name" required value="${escapeHtml(p.pl?.cardName || '')}" placeholder="FOGGY HOODIE">
              </div>
              <div class="wp-field">
                <label for="pe-pl-desc">Opis produktu (PL)</label>
                <textarea id="pe-pl-desc" rows="4" placeholder="Opis produktu...">${escapeHtml(p.pl?.desc || '')}</textarea>
              </div>
              <div class="wp-field">
                <label for="pe-pl-specs">Specyfikacja — 1 punkt w linii (PL)</label>
                <textarea id="pe-pl-specs" rows="4" placeholder="100% bawełna 480 GSM&#10;Krój boxy oversized">${escapeHtml((p.pl?.specs || []).join('\n'))}</textarea>
              </div>
            </div>
          </div>

          <div class="wp-postbox">
            <div class="wp-postbox-head">Wersja Angielska (EN — opcjonalnie)</div>
            <div class="wp-postbox-body wp-stack">
              <div class="wp-field">
                <label for="pe-en-name">Tytuł produktu (EN)</label>
                <input type="text" id="pe-en-name" value="${escapeHtml(p.en?.cardName || '')}" placeholder="Zostaw puste = taki sam jak PL">
              </div>
              <div class="wp-field">
                <label for="pe-en-desc">Opis produktu (EN)</label>
                <textarea id="pe-en-desc" rows="4" placeholder="English product description...">${escapeHtml(p.en?.desc || '')}</textarea>
              </div>
              <div class="wp-field">
                <label for="pe-en-specs">Specyfikacja — 1 punkt w linii (EN)</label>
                <textarea id="pe-en-specs" rows="4" placeholder="100% 480 GSM cotton">${escapeHtml((p.en?.specs || []).join('\n'))}</textarea>
              </div>
            </div>
          </div>
        </div>

        <div class="wp-postbox">
          <div class="wp-postbox-head">
            <span>Zdjęcia produktu — karuzela lewo/prawo (${imgs.length}/8)</span>
            <label class="wp-btn wp-btn-primary" style="cursor:pointer;">
              + Wgraj zdjęcia z dysku
              <input type="file" id="pe-upload-files" accept="image/*" multiple style="display:none;">
            </label>
          </div>
          <div class="wp-postbox-body wp-stack">
            <div class="wp-inline-form">
              <div class="wp-field" style="flex:1;">
                <input type="url" id="pe-image-url" placeholder="Albo wklej link do zdjęcia (https://... lub /assets/...)">
              </div>
              <button type="button" class="wp-btn" id="pe-add-url-btn">Dodaj link</button>
            </div>

            ${imgs.length === 0
              ? '<div style="color:#50575e;font-size:12px;">Brak wgranych zdjęć — sklep użyje domyślnego podglądu (dla koszulki 3D snapshot, dla reszty studio placeholder). Pierwsze wgrane zdjęcie staje się okładką karty.</div>'
              : `
                <div class="wp-gallery-grid">
                  ${imgs.map((src, i) => `
                    <div class="wp-gallery-item">
                      <img src="${escapeHtml(src)}" alt="Zdjęcie ${i + 1}">
                      <div class="wp-gallery-badge">${i === 0 ? 'GŁÓWNE' : `#${i + 1}`}</div>
                      <div class="wp-gallery-actions">
                        <button type="button" class="wp-btn" data-img-move="${i}" data-dir="-1" ${i === 0 ? 'disabled' : ''} title="Przesuń w lewo">←</button>
                        <button type="button" class="wp-btn" data-img-move="${i}" data-dir="1" ${i === imgs.length - 1 ? 'disabled' : ''} title="Przesuń w prawo">→</button>
                        <button type="button" class="wp-btn wp-btn-danger" data-img-remove="${i}" title="Usuń">✕</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `
            }
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" class="wp-btn" id="cancel-product-modal">Anuluj</button>
          <button type="submit" class="wp-btn wp-btn-primary wp-btn-lg" ${state.saving ? 'disabled' : ''}>
            ${state.saving ? 'Zapisywanie...' : 'Zapisz produkt'}
          </button>
        </div>
      </form>
    `;
  }

  function renderOrdersTable(list) {
    if (list.length === 0) {
      return '<div style="padding:24px;text-align:center;color:#50575e;">Brak zamówień spełniających kryteria.</div>';
    }
    return `
      <table class="wp-list-table">
        <thead>
          <tr>
            <th>Zamówienie</th>
            <th>Data</th>
            <th>Klient</th>
            <th>Dostawa</th>
            <th>Status</th>
            <th>Kwota</th>
            <th>Akcje</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map(o => {
              const itemsText = (o.items || []).map(i => `${i.qty}× ${i.name || i.sku || 'Produkt'} (${i.size})`).join(', ');
              return `
                <tr>
                  <td>
                    <button type="button" class="wp-btn" style="border:none;padding:0;background:none;font-weight:600;" data-open-order="${escapeHtml(o.id)}">#${escapeHtml(o.id)}</button>
                    <div style="font-size:12px;color:#50575e;">${escapeHtml(itemsText)}</div>
                  </td>
                  <td>${fmtDate(o.createdAt)}</td>
                  <td>
                    <strong>${escapeHtml(o.customer?.name)}</strong>
                    <div style="font-size:12px;color:#50575e;">${escapeHtml(o.customer?.email)}</div>
                  </td>
                  <td>
                    <div>${escapeHtml(o.delivery?.label)}</div>
                    <div style="font-size:12px;color:#50575e;">${escapeHtml(o.delivery?.destination)}</div>
                  </td>
                  <td><span class="status-pill status-${escapeHtml(o.status)}">${STATUS_LABELS[o.status] || o.status}</span></td>
                  <td><strong>${o.totalPln} PLN</strong></td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="wp-btn" data-open-order="${escapeHtml(o.id)}">Szczegóły</button>
                      ${
                        !o.delivery?.trackingNumber && o.status !== 'cancelled'
                          ? `<button type="button" class="wp-btn wp-btn-primary" data-ship-furgonetka="${escapeHtml(o.id)}">Nadaj paczkę</button>`
                          : ''
                      }
                    </div>
                  </td>
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
    `;
  }

  function renderOrderModal(orderId) {
    const o = state.orders.find(x => x.id === orderId);
    if (!o) return '';
    return `
      <div class="wp-modal-head">
        <h3>Zamówienie #${escapeHtml(o.id)}</h3>
        <button type="button" class="wp-btn" id="close-order-modal">Zamknij</button>
      </div>
      <div class="wp-modal-body">
        <div class="wp-detail-grid">
          <div class="wp-postbox">
            <div class="wp-postbox-head">Dane klienta</div>
            <div class="wp-postbox-body">
              <p><strong>${escapeHtml(o.customer?.name)}</strong></p>
              <p>${escapeHtml(o.customer?.email)}</p>
              <p>${escapeHtml(o.customer?.phone)}</p>
            </div>
          </div>

          <div class="wp-postbox">
            <div class="wp-postbox-head">Dostawa</div>
            <div class="wp-postbox-body">
              <p><strong>${escapeHtml(o.delivery?.label)}</strong></p>
              <p>Cel: ${escapeHtml(o.delivery?.destination)}</p>
              <p>Nr listu: <code>${escapeHtml(o.delivery?.trackingNumber || 'Nie wygenerowano')}</code></p>
            </div>
          </div>
        </div>

        <div class="wp-postbox">
          <div class="wp-postbox-head">Pozycje i płatność</div>
          <div class="wp-postbox-body">
            ${(o.items || []).map(i => `<p>${i.qty} × <strong>${escapeHtml(i.name)}</strong> (Rozmiar: ${escapeHtml(i.size)}) — ${i.qty * i.unitPricePln} PLN</p>`).join('')}
            ${o.promoCode ? `<p>Kod rabatowy: <strong>${escapeHtml(o.promoCode)}</strong> (−${o.discountPln} PLN)</p>` : ''}
            <p>Dostawa: ${o.delivery?.costPln || 0} PLN</p>
            <p style="margin-top:8px;font-size:15px;"><strong>Razem: ${o.totalPln} PLN</strong></p>
          </div>
        </div>

        <div class="wp-postbox">
          <div class="wp-postbox-head">Zarządzanie zamówieniem</div>
          <div class="wp-postbox-body" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <select id="modal-status-select" style="height:32px;padding:0 10px;border:1px solid #8c8f94;border-radius:3px;">
              ${Object.entries(STATUS_LABELS)
                .map(([k, lbl]) => `<option value="${k}"${o.status === k ? ' selected' : ''}>${lbl}</option>`)
                .join('')}
            </select>
            <button type="button" class="wp-btn wp-btn-primary" id="save-status-btn">Zapisz status</button>
            <button type="button" class="wp-btn" id="modal-furgonetka-btn">Wygeneruj paczkę w Furgonetka.pl</button>
          </div>
        </div>
      </div>
    `;
  }

  function syncDraftFromProductForm() {
    if (!state.editingProduct || !document.getElementById('product-editor-form')) return;
    const p = state.editingProduct;
    p.sku = (document.getElementById('pe-sku')?.value || p.sku).trim().toUpperCase();
    p.pricePln = Math.max(1, Math.round(Number(document.getElementById('pe-price')?.value) || p.pricePln));
    const sizes = (document.getElementById('pe-sizes')?.value || '')
      .split(',')
      .map(s => s.trim().toUpperCase())
      .filter(Boolean);
    p.sizes = sizes.length > 0 ? sizes : ['ONE SIZE'];
    p.defaultSize = p.sizes.includes(p.defaultSize) ? p.defaultSize : p.sizes[0];
    p.published = Boolean(document.getElementById('pe-published')?.checked);
    p.inStock = Boolean(document.getElementById('pe-instock')?.checked);

    const plName = (document.getElementById('pe-pl-name')?.value || '').trim();
    const plDesc = (document.getElementById('pe-pl-desc')?.value || '').trim();
    const plSpecs = (document.getElementById('pe-pl-specs')?.value || '').split('\n').map(s => s.trim()).filter(Boolean);
    const enName = (document.getElementById('pe-en-name')?.value || '').trim();
    const enDesc = (document.getElementById('pe-en-desc')?.value || '').trim();
    const enSpecs = (document.getElementById('pe-en-specs')?.value || '').split('\n').map(s => s.trim()).filter(Boolean);

    p.pl = { cardName: plName || p.sku, shortName: plName || p.sku, desc: plDesc, specs: plSpecs };
    p.en = {
      cardName: enName || p.pl.cardName,
      shortName: enName || p.pl.shortName,
      desc: enDesc || p.pl.desc,
      specs: enSpecs.length > 0 ? enSpecs : p.pl.specs
    };
  }

  function bindAdminEvents() {
    document.getElementById('wp-logout-btn').addEventListener('click', async () => {
      await api('/api/auth/logout', { method: 'POST' });
      state.authenticated = false;
      renderLogin();
    });

    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.tab = btn.dataset.tab;
        state.notice = null;
        renderAdmin();
      });
    });

    const refBtn = document.getElementById('refresh-data-btn');
    if (refBtn) refBtn.addEventListener('click', loadAdminData);

    document.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filterStatus = btn.dataset.filter;
        renderAdmin();
      });
    });

    const searchEl = document.getElementById('orders-search');
    if (searchEl) {
      searchEl.addEventListener('input', e => {
        state.search = e.target.value;
        renderAdmin();
        const again = document.getElementById('orders-search');
        if (again) {
          again.focus();
          again.setSelectionRange(again.value.length, again.value.length);
        }
      });
    }

    document.querySelectorAll('[data-open-order]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedOrderId = btn.dataset.openOrder;
        renderAdmin();
      });
    });

    document.querySelectorAll('[data-ship-furgonetka]').forEach(btn => {
      btn.addEventListener('click', () => createFurgonetkaShipment(btn.dataset.shipFurgonetka));
    });

    const backdrop = document.getElementById('order-modal-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', e => {
        if (e.target === backdrop) {
          state.selectedOrderId = null;
          renderAdmin();
        }
      });
    }

    const closeModalBtn = document.getElementById('close-order-modal');
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', () => {
        state.selectedOrderId = null;
        renderAdmin();
      });
    }

    const saveStatusBtn = document.getElementById('save-status-btn');
    if (saveStatusBtn) {
      saveStatusBtn.addEventListener('click', async () => {
        const status = document.getElementById('modal-status-select').value;
        const res = await api(`/api/admin/orders/${encodeURIComponent(state.selectedOrderId)}`, {
          method: 'PATCH',
          body: JSON.stringify({ status })
        });
        if (res.ok) {
          state.notice = { type: 'success', text: `Zaktualizowano status zamówienia #${state.selectedOrderId}.` };
          await loadAdminData();
        }
      });
    }

    const modalFrgBtn = document.getElementById('modal-furgonetka-btn');
    if (modalFrgBtn) {
      modalFrgBtn.addEventListener('click', () => createFurgonetkaShipment(state.selectedOrderId));
    }

    // ── Products Tab Actions ──────────────────────────────────────────────
    const addProdBtn = document.getElementById('add-product-btn');
    if (addProdBtn) {
      addProdBtn.addEventListener('click', () => {
        const nextNum = (state.storeConfig.products || []).length + 1;
        state.editingIsNew = true;
        state.editingProduct = {
          id: `prod-${Date.now().toString(36)}`,
          sku: `FG-0${nextNum}`,
          pricePln: 199,
          sizes: ['S', 'M', 'L', 'XL'],
          defaultSize: 'L',
          published: true,
          inStock: true,
          images: [],
          pl: { cardName: 'NOWY PRODUKT', shortName: 'PRODUKT', desc: '', specs: ['100% bawełna premium (Polska)'] },
          en: { cardName: '', shortName: '', desc: '', specs: [] }
        };
        renderAdmin();
      });
    }

    document.querySelectorAll('[data-edit-product]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.editProduct);
        const target = state.storeConfig.products[idx];
        if (!target) return;
        state.editingIsNew = false;
        state.editingProduct = JSON.parse(JSON.stringify(target));
        state.editingProduct._editIdx = idx;
        renderAdmin();
      });
    });

    document.querySelectorAll('[data-delete-product]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.dataset.deleteProduct);
        const target = state.storeConfig.products[idx];
        if (!target) return;
        if (!window.confirm(`Usunąć produkt "${target.pl?.cardName || target.sku}" ze sklepu?`)) return;
        const nextProducts = state.storeConfig.products.filter((_, i) => i !== idx);
        await persistStoreConfig({ products: nextProducts }, `Usunięto produkt ${target.pl?.cardName || target.sku}.`);
      });
    });

    // ── Product Editor Modal Actions ──────────────────────────────────────
    const prodBackdrop = document.getElementById('product-modal-backdrop');
    if (prodBackdrop) {
      prodBackdrop.addEventListener('click', e => {
        if (e.target === prodBackdrop) {
          state.editingProduct = null;
          renderAdmin();
        }
      });
    }
    const closeProdBtn = document.getElementById('close-product-modal');
    const cancelProdBtn = document.getElementById('cancel-product-modal');
    [closeProdBtn, cancelProdBtn].forEach(b => {
      if (b) b.addEventListener('click', () => { state.editingProduct = null; renderAdmin(); });
    });

    const uploadInput = document.getElementById('pe-upload-files');
    if (uploadInput) {
      uploadInput.addEventListener('change', async e => {
        syncDraftFromProductForm();
        const files = Array.from(e.target.files || []);
        if (!files.length || !state.editingProduct) return;
        state.editingProduct.images = state.editingProduct.images || [];
        for (const file of files) {
          if (state.editingProduct.images.length >= 8) break;
          try {
            const dataUrl = await compressImageFile(file, 1100, 0.84);
            state.editingProduct.images.push(dataUrl);
          } catch (err) {
            state.notice = { type: 'error', text: err.message };
          }
        }
        renderAdmin();
      });
    }

    const addUrlBtn = document.getElementById('pe-add-url-btn');
    if (addUrlBtn) {
      addUrlBtn.addEventListener('click', () => {
        syncDraftFromProductForm();
        const urlInput = document.getElementById('pe-image-url');
        const val = (urlInput?.value || '').trim();
        if (!val || !state.editingProduct) return;
        state.editingProduct.images = state.editingProduct.images || [];
        if (state.editingProduct.images.length < 8) {
          state.editingProduct.images.push(val);
        }
        renderAdmin();
      });
    }

    document.querySelectorAll('[data-img-move]').forEach(btn => {
      btn.addEventListener('click', () => {
        syncDraftFromProductForm();
        const i = Number(btn.dataset.imgMove);
        const dir = Number(btn.dataset.dir);
        const imgs = state.editingProduct?.images;
        if (!imgs || i + dir < 0 || i + dir >= imgs.length) return;
        [imgs[i], imgs[i + dir]] = [imgs[i + dir], imgs[i]];
        renderAdmin();
      });
    });

    document.querySelectorAll('[data-img-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        syncDraftFromProductForm();
        const i = Number(btn.dataset.imgRemove);
        if (!state.editingProduct?.images) return;
        state.editingProduct.images.splice(i, 1);
        renderAdmin();
      });
    });

    const prodForm = document.getElementById('product-editor-form');
    if (prodForm) {
      prodForm.addEventListener('submit', async e => {
        e.preventDefault();
        syncDraftFromProductForm();
        const draft = { ...state.editingProduct };
        const editIdx = draft._editIdx;
        delete draft._editIdx;

        const nextProducts = [...(state.storeConfig.products || [])];
        if (state.editingIsNew || editIdx === undefined) {
          nextProducts.push(draft);
        } else {
          nextProducts[editIdx] = draft;
        }

        const ok = await persistStoreConfig(
          { products: nextProducts },
          `Zapisano produkt "${draft.pl.cardName}" (${draft.pricePln} PLN). Zmiany są już widoczne w sklepie.`
        );
        if (ok) {
          state.editingProduct = null;
          renderAdmin();
        }
      });
    }

    // ── Promo Codes & Store Settings Actions ──────────────────────────────
    const addPromoForm = document.getElementById('add-promo-form');
    if (addPromoForm) {
      addPromoForm.addEventListener('submit', async e => {
        e.preventDefault();
        const code = (document.getElementById('new-promo-code').value || '')
          .trim()
          .toUpperCase()
          .replace(/[^A-Z0-9_-]/g, '');
        const percent = Math.max(1, Math.min(99, Math.round(Number(document.getElementById('new-promo-pct').value) || 0)));
        const note = (document.getElementById('new-promo-note').value || '').trim() || `-${percent}%`;
        if (!code || !percent) return;

        const existing = (state.storeConfig.promos || []).filter(p => p.code !== code);
        const nextPromos = [{ code, percent, active: true, note }, ...existing];
        await persistStoreConfig({ promos: nextPromos }, `Dodano kod rabatowy ${code} (−${percent}%).`);
      });
    }

    document.querySelectorAll('[data-toggle-promo]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.dataset.togglePromo);
        const nextPromos = (state.storeConfig.promos || []).map((p, i) =>
          i === idx ? { ...p, active: p.active === false } : p
        );
        const target = nextPromos[idx];
        await persistStoreConfig(
          { promos: nextPromos },
          `Kod ${target.code} jest teraz ${target.active ? 'aktywny' : 'wyłączony'}.`
        );
      });
    });

    document.querySelectorAll('[data-delete-promo]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.dataset.deletePromo);
        const target = state.storeConfig.promos[idx];
        if (!target) return;
        const nextPromos = state.storeConfig.promos.filter((_, i) => i !== idx);
        await persistStoreConfig({ promos: nextPromos }, `Usunięto kod rabatowy ${target.code}.`);
      });
    });

    const settingsForm = document.getElementById('store-settings-form');
    if (settingsForm) {
      settingsForm.addEventListener('submit', async e => {
        e.preventDefault();
        const freeShippingPln = Math.max(0, Math.round(Number(document.getElementById('set-free-ship').value) || 0));
        const eurRate = Number(document.getElementById('set-eur-rate').value) || 4.25;
        await persistStoreConfig(
          { settings: { freeShippingPln, eurRate } },
          `Zapisano ustawienia (darmowa dostawa od ${freeShippingPln} PLN, kurs ${eurRate} PLN/EUR).`
        );
      });
    }
  }

  async function createFurgonetkaShipment(orderId) {
    const res = await api(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ action: 'create_furgonetka' })
    });
    if (res.ok) {
      state.notice = {
        type: 'success',
        text: `Wygenerowano przesyłkę Furgonetka.pl dla #${orderId} (list: ${res.data.order.delivery.trackingNumber}).`
      };
      await loadAdminData();
    } else {
      state.notice = { type: 'error', text: res.data?.error || 'Błąd generowania przesyłki.' };
      renderAdmin();
    }
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
