/* ==========================================================================
   FoGGy Store — WordPress-style Admin Panel Controller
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
    tab: 'dashboard', // 'dashboard' | 'orders' | 'products' | 'integrations'
    filterStatus: 'all',
    search: '',
    orders: [],
    stats: { totalOrders: 0, revenuePln: 0, pendingCount: 0, shippedCount: 0 },
    integrations: { kvBound: false, p24: { configured: false, sandbox: true }, furgonetka: { configured: false, sandbox: true } },
    selectedOrderId: null,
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
    return String(str || '')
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
    const res = await api('/api/admin/orders');
    if (res.status === 401) {
      state.authenticated = false;
      renderLogin();
      return;
    }
    if (res.ok) {
      state.orders = res.data.orders || [];
      state.stats = res.data.stats || state.stats;
      state.integrations = res.data.integrations || state.integrations;
    }
    renderAdmin();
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
          <button type="button" class="wp-nav-item${state.tab === 'products' ? ' active' : ''}" data-tab="products">Produkty</button>
          <button type="button" class="wp-nav-item${state.tab === 'integrations' ? ' active' : ''}" data-tab="integrations">Integracje</button>
        </aside>

        <main class="wp-main">
          ${state.notice ? `<div class="wp-notice ${state.notice.type}" style="margin-bottom:16px;">${escapeHtml(state.notice.text)}</div>` : ''}
          ${renderTabContent(filteredOrders)}
        </main>
      </div>

      <div class="wp-modal-backdrop${state.selectedOrderId ? ' open' : ''}" id="order-modal-backdrop">
        <div class="wp-modal">${state.selectedOrderId ? renderOrderModal(state.selectedOrderId) : ''}</div>
      </div>
    `;

    bindAdminEvents();
  }

  function renderTabContent(filteredOrders) {
    if (state.tab === 'dashboard') {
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
              <div class="wp-stat-sub">Drop 01 — Driven By Bass Tee</div>
            </div>
          </div>
          <div class="wp-postbox">
            <div class="wp-postbox-head">Do spakowania</div>
            <div class="wp-postbox-body">
              <div class="wp-stat-val">${state.stats.pendingCount}</div>
              <div class="wp-stat-sub">Wymagają nadania w Furgonetka.pl</div>
            </div>
          </div>
          <div class="wp-postbox">
            <div class="wp-postbox-head">Wysłane</div>
            <div class="wp-postbox-body">
              <div class="wp-stat-val">${state.stats.shippedCount}</div>
              <div class="wp-stat-sub">Przekazane przewoźnikom</div>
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
      return `
        <div class="wp-page-header">
          <h1 class="wp-page-title">Produkty</h1>
        </div>
        <div class="wp-table-wrap">
          <table class="wp-list-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Nazwa produktu</th>
                <th>Cena</th>
                <th>Rozmiary</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>FG-HAT</strong></td>
                <td><strong>FOGGY HAT</strong> (6-Panel 320 GSM)</td>
                <td>119 PLN</td>
                <td>ONE SIZE</td>
                <td><span class="status-pill status-paid">Opublikowany</span></td>
              </tr>
              <tr>
                <td><strong>FG-HOD</strong></td>
                <td><strong>FOGGY HOODIE</strong> (Bluza 480 GSM)</td>
                <td>329 PLN</td>
                <td>S, M, L, XL</td>
                <td><span class="status-pill status-paid">Opublikowany</span></td>
              </tr>
              <tr>
                <td><strong>FG-TEE</strong></td>
                <td><strong>FOGGY TEE</strong> (Koszulka 280 GSM)</td>
                <td>179 PLN</td>
                <td>S, M, L, XL</td>
                <td><span class="status-pill status-paid">Opublikowany</span></td>
              </tr>
            </tbody>
          </table>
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
            <p>Odbiór osobisty jest wyłączony. Obsługiwane metody: InPost Paczkomat 24/7 oraz Kurier DPD.</p>
            <p><strong>Tryb:</strong> ${frg.sandbox ? 'Sandbox' : 'Produkcyjny'}</p>
            <p><strong>Wymagana zmienna w Cloudflare Pages:</strong><br><code>FURGONETKA_TOKEN</code></p>
          </div>
        </div>

        <div class="wp-postbox" style="grid-column:1 / -1;">
          <div class="wp-postbox-head">
            <span>Baza danych zamówień (Cloudflare KV)</span>
            <span class="status-pill ${state.integrations.kvBound ? 'status-paid' : 'status-processing'}">${state.integrations.kvBound ? 'KV Podpięte' : 'Pamięć tymczasowa (Worker)'}</span>
          </div>
          <div class="wp-postbox-body">
            <p>Aby zamówienia zapisywały się trwale między restartami workera, podepnij w panelu Cloudflare Pages namespace KV pod nazwą zmiennej <code>FOGGY_KV</code>.</p>
          </div>
        </div>
      </div>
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
            <th>Dostawa (Furgonetka)</th>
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
            <div class="wp-postbox-head">Dostawa (Furgonetka.pl)</div>
            <div class="wp-postbox-body">
              <p><strong>${escapeHtml(o.delivery?.label)}</strong></p>
              <p>Cel: ${escapeHtml(o.delivery?.destination)}</p>
              <p>Nr listu: <code>${escapeHtml(o.delivery?.trackingNumber || 'Nie wygenerowano')}</code></p>
            </div>
          </div>
        </div>

        <div class="wp-postbox">
          <div class="wp-postbox-head">Pozycje i płatność (Przelewy24)</div>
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
