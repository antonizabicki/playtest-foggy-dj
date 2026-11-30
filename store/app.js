/* ==========================================================================
   FoGGy // STORE — Minimalist Storefront Controller (PL default / EN toggle)
   ========================================================================== */

(() => {
  'use strict';

  const EUR_RATE = 4.25;
  const TEE_PRICE_PLN = 179;
  const FREE_SHIPPING_PLN = 350;

  const I18N = {
    pl: {
      page_title: 'FoGGy // STORE',
      nav_back: '← FOGGY.DJ',
      nav_cart: 'KOSZYK',
      meta_drop: 'DROP 01 // LIMITOWANA EDYCJA',
      zoom_hint: 'KLIKNIJ ABY POWIĘKSZYĆ [+]',
      in_stock: 'DOSTĘPNY',
      tee_desc:
        'Ciężki T-shirt o kroju boxy z bawełny czesanej 280 GSM. Gruby ściągacz pod szyją, obniżona linia ramion i sitodruk wysokiej gęstości w kolorze #FEED01 inspirowany projektem #BALCONYBOY.',
      size_label: 'ROZMIAR',
      size_guide: 'TABELA ROZMIARÓW [↗]',
      add_to_cart: 'DODAJ DO KOSZYKA',
      perk_ship: 'WYSYŁKA 24H PL/EU',
      perk_returns: '14 DNI NA ZWROT',
      perk_origin: 'USZYTO W POLSCE',
      acc: [
        {
          title: 'MATERIAŁ I KRÓJ',
          body: '100% bawełna czesana 280 GSM (pranie enzymatyczne). Krój boxy oversized, gruby ściągacz przy szyi 2.8 cm, podwójne szwy, sitodruk HD #FEED01 + biel.'
        },
        {
          title: 'DOSTAWA 24H I ZWROTY',
          body: 'Wysyłka w 24h z Warszawy (InPost Paczkomat 15 PLN, kurier DPD 19 PLN, odbiór Warszawa 0 PLN). Darmowa dostawa od 350 PLN. 14 dni na zwrot lub wymianę.'
        },
        {
          title: 'PIELĘGNACJA',
          body: 'Prać na lewej stronie w 30°C. Nie suszyć w suszarce bębnowej, prasować omijając nadruk.'
        }
      ],
      cs_heading: 'WKRÓTCE WIĘCEJ',
      cs_meta: 'KOLEJNE POZYCJE W PRZYGOTOWANIU',
      cs_slot1_title: 'WKRÓTCE WIĘCEJ',
      cs_slot1_desc: 'Kolejny element kolekcji #BALCONYBOY w fazie produkcji.',
      cs_slot2_title: 'KOLEJNY DROP',
      cs_slot2_desc: 'Limitowane nakłady — bez restocku po wyprzedaniu.',
      notify_title: 'POWIADOM MNIE',
      notify_desc: 'Zostaw e-mail, żeby dostać dostęp do kolejnych rzeczy przed premierą.',
      notify_placeholder: 'TWÓJ@EMAIL.COM',
      notify_btn: 'ZAPISZ SIĘ [→]',
      notify_ok: (email) => `ZAPISANO: ${email}`,
      cart_sub: 'PRODUKTY',
      cart_ship: 'DOSTAWA',
      cart_free: 'GRATIS',
      cart_total: 'RAZEM',
      cart_checkout: 'PRZEJDŹ DO KASY [→]',
      cart_empty: 'TWÓJ KOSZYK JEST PUSTY.',
      cart_size: 'ROZMIAR',
      sizing_title: 'TABELA ROZMIARÓW (CM)',
      sizing_html: `
        <p style="font-size:0.78rem;color:#aaaaaa;text-transform:none;line-height:1.65;">
          Krój boxy oversized — wybierz swój standardowy rozmiar dla luźnej sylwetki. Tolerancja pomiaru +/- 1.5 cm.
        </p>
        <table class="spec-table">
          <thead><tr><th>ROZMIAR</th><th>SZEROKOŚĆ</th><th>DŁUGOŚĆ</th><th>RĘKAW</th></tr></thead>
          <tbody>
            <tr><td>S</td><td>56 CM</td><td>70 CM</td><td>22 CM</td></tr>
            <tr><td>M</td><td>59 CM</td><td>73 CM</td><td>23 CM</td></tr>
            <tr><td>L</td><td>62 CM</td><td>76 CM</td><td>24 CM</td></tr>
            <tr><td>XL</td><td>65 CM</td><td>79 CM</td><td>25 CM</td></tr>
          </tbody>
        </table>
      `,
      co_title: 'ZAMÓWIENIE // PLAYTEST',
      co_deliveries: [
        { id: 'inpost', name: 'INPOST PACZKOMAT 24/7', costPln: 15 },
        { id: 'dpd', name: 'KURIER DPD (PL / UE)', costPln: 19 },
        { id: 'pickup', name: 'ODBIÓR OSOBISTY WARSZAWA', costPln: 0 }
      ],
      co_payments: [
        { id: 'blik', name: 'BLIK' },
        { id: 'card', name: 'APPLE PAY / KARTA' },
        { id: 'p24', name: 'PRZELEWY24' }
      ],
      co_delivery_head: 'METODA DOSTAWY',
      co_payment_head: 'METODA PŁATNOŚCI',
      co_name: 'IMIĘ I NAZWISKO',
      co_email: 'E-MAIL',
      co_phone: 'TELEFON',
      co_dest_locker: 'KOD PACZKOMATU',
      co_dest_addr: 'ADRES DOSTAWY',
      co_demo_note: 'Tryb playtest — zamówienie testowe, bez pobierania płatności.',
      co_submit: (tot) => `ZAMAWIAM — ${tot}`,
      co_confirmed: 'ZAMÓWIENIE POTWIERDZONE',
      co_back: 'WRÓĆ DO SKLEPU',
      toast_added: (size) => `DODANO DO KOSZYKA // ROZMIAR ${size}`
    },

    en: {
      page_title: 'FoGGy // STORE',
      nav_back: '← FOGGY.DJ',
      nav_cart: 'BAG',
      meta_drop: 'DROP 01 // LIMITED EDITION',
      zoom_hint: 'CLICK TO ZOOM [+]',
      in_stock: 'IN STOCK',
      tee_desc:
        'Heavyweight 280 GSM combed-cotton boxy T-shirt. Thick ribbed collar, dropped shoulders, and high-density #FEED01 screenprint inspired by the #BALCONYBOY project.',
      size_label: 'SIZE',
      size_guide: 'SIZE GUIDE [↗]',
      add_to_cart: 'ADD TO BAG',
      perk_ship: '24H PL / EU DISPATCH',
      perk_returns: '14-DAY RETURNS',
      perk_origin: 'MADE IN POLAND',
      acc: [
        {
          title: 'FABRIC & FIT',
          body: '100% combed cotton 280 GSM (enzyme-washed). Boxy oversized fit, 2.8 cm thick ribbed collar, twin-needle seams, high-density #FEED01 + white screenprint.'
        },
        {
          title: '24H SHIPPING & RETURNS',
          body: 'Dispatched within 24h from Warsaw (InPost Locker 15 PLN, DPD PL/EU 19 PLN, Warsaw pickup free). Free shipping over 350 PLN / 82 EUR. 14-day returns.'
        },
        {
          title: 'CARE',
          body: 'Machine wash cold (30°C) inside out. Do not tumble dry. Do not iron directly over print.'
        }
      ],
      cs_heading: 'MORE COMING SOON',
      cs_meta: 'NEXT PIECES IN PRODUCTION',
      cs_slot1_title: 'COMING SOON',
      cs_slot1_desc: 'Next piece in the #BALCONYBOY capsule is currently in production.',
      cs_slot2_title: 'NEXT DROP',
      cs_slot2_desc: 'Limited runs — no restocks once sold out.',
      notify_title: 'NOTIFY ME',
      notify_desc: 'Leave your email for early access before upcoming pieces drop.',
      notify_placeholder: 'YOUR@EMAIL.COM',
      notify_btn: 'JOIN LIST [→]',
      notify_ok: (email) => `REGISTERED: ${email}`,
      cart_sub: 'SUBTOTAL',
      cart_ship: 'SHIPPING',
      cart_free: 'FREE',
      cart_total: 'TOTAL',
      cart_checkout: 'PROCEED TO CHECKOUT [→]',
      cart_empty: 'YOUR BAG IS EMPTY.',
      cart_size: 'SIZE',
      sizing_title: 'SIZE GUIDE (CM)',
      sizing_html: `
        <p style="font-size:0.78rem;color:#aaaaaa;text-transform:none;line-height:1.65;">
          Boxy oversized fit — take your regular size for the intended drape. Measurement tolerance +/- 1.5 cm.
        </p>
        <table class="spec-table">
          <thead><tr><th>SIZE</th><th>CHEST</th><th>LENGTH</th><th>SLEEVE</th></tr></thead>
          <tbody>
            <tr><td>S</td><td>56 CM</td><td>70 CM</td><td>22 CM</td></tr>
            <tr><td>M</td><td>59 CM</td><td>73 CM</td><td>23 CM</td></tr>
            <tr><td>L</td><td>62 CM</td><td>76 CM</td><td>24 CM</td></tr>
            <tr><td>XL</td><td>65 CM</td><td>79 CM</td><td>25 CM</td></tr>
          </tbody>
        </table>
      `,
      co_title: 'CHECKOUT // PLAYTEST',
      co_deliveries: [
        { id: 'inpost', name: 'INPOST LOCKER 24/7 (PL)', costPln: 15 },
        { id: 'dpd', name: 'DPD COURIER (PL / EU)', costPln: 19 },
        { id: 'pickup', name: 'WARSAW LOCAL PICKUP', costPln: 0 }
      ],
      co_payments: [
        { id: 'blik', name: 'BLIK' },
        { id: 'card', name: 'APPLE PAY / CARD' },
        { id: 'p24', name: 'PRZELEWY24' }
      ],
      co_delivery_head: 'DELIVERY METHOD',
      co_payment_head: 'PAYMENT METHOD',
      co_name: 'FULL NAME',
      co_email: 'E-MAIL',
      co_phone: 'PHONE',
      co_dest_locker: 'LOCKER CODE',
      co_dest_addr: 'SHIPPING ADDRESS',
      co_demo_note: 'Playtest mode — test order preview, no charge will be made.',
      co_submit: (tot) => `PLACE ORDER — ${tot}`,
      co_confirmed: 'ORDER CONFIRMED',
      co_back: 'BACK TO STORE',
      toast_added: (size) => `ADDED TO BAG // SIZE ${size}`
    }
  };

  // Default language is always Polish ('pl')
  const state = {
    lang: localStorage.getItem('foggy_store_lang') === 'en' ? 'en' : 'pl',
    currency: localStorage.getItem('foggy_store_currency') === 'EUR' ? 'EUR' : 'PLN',
    size: 'L',
    cart: safeParse(localStorage.getItem('foggy_store_cart'), []),
    delivery: 'inpost',
    payment: 'blik'
  };

  function safeParse(str, fallback) {
    try { return str ? JSON.parse(str) : fallback; } catch { return fallback; }
  }

  function saveState() {
    localStorage.setItem('foggy_store_lang', state.lang);
    localStorage.setItem('foggy_store_currency', state.currency);
    localStorage.setItem('foggy_store_cart', JSON.stringify(state.cart));
  }

  function t() {
    return I18N[state.lang] || I18N.pl;
  }

  function fmt(pln) {
    if (state.currency === 'EUR') return `${Math.round(pln / EUR_RATE)} EUR`;
    return `${Math.round(pln)} PLN`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // ── Apply Language & Render ─────────────────────────────────────────────
  function applyLang() {
    const d = t();
    document.documentElement.lang = state.lang;
    document.title = d.page_title;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (d[k]) {
        el.textContent = d[k];
        if (el.classList.contains('matrix-text')) el.dataset.value = d[k];
      }
    });

    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    document.querySelectorAll('[data-currency]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.currency === state.currency);
    });

    document.getElementById('product-price').textContent = fmt(TEE_PRICE_PLN);
    document.getElementById('notify-email').placeholder = d.notify_placeholder;
    document.getElementById('sizing-body').innerHTML = d.sizing_html;

    renderAccordion();
    renderCart();
    if (document.getElementById('checkout-modal').classList.contains('open')) renderCheckout();
  }

  function renderAccordion() {
    const wrap = document.getElementById('spec-accordion');
    wrap.innerHTML = t().acc
      .map(
        (item, idx) => `
          <div class="acc-item${idx === 0 ? ' open' : ''}">
            <button type="button" class="acc-trigger" data-acc="${idx}">
              <span>${item.title}</span><span>${idx === 0 ? '−' : '+'}</span>
            </button>
            <div class="acc-body">${item.body}</div>
          </div>
        `
      )
      .join('');
  }

  // ── Cart & Totals ───────────────────────────────────────────────────────
  function getTotals() {
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const subPln = count * TEE_PRICE_PLN;
    const free = subPln === 0 || subPln >= FREE_SHIPPING_PLN;
    const shipPln = subPln === 0 ? 0 : free ? 0 : 15;
    return { count, subPln, free, shipPln, grandPln: subPln + shipPln };
  }

  function renderCart() {
    const d = t();
    const m = getTotals();

    document.getElementById('cart-count').textContent = m.count;
    document.getElementById('open-cart-btn').classList.toggle('has-items', m.count > 0);
    document.getElementById('drawer-title').textContent = `${d.nav_cart} [${m.count}]`;

    const list = document.getElementById('cart-items');
    if (state.cart.length === 0) {
      list.innerHTML = `<div class="cart-empty"><div>${d.cart_empty}</div></div>`;
    } else {
      list.innerHTML = state.cart
        .map(
          item => `
            <div class="cart-item">
              <img src="/assets/products/prod-tee.jpg" alt="Driven By Bass Tee">
              <div class="cart-item-info">
                <div class="cart-item-top">
                  <span>DRIVEN BY BASS TEE</span>
                  <button type="button" class="cart-remove" data-remove="${item.size}" aria-label="Remove">✕</button>
                </div>
                <div class="cart-item-meta">${d.cart_size}: ${item.size}</div>
                <div class="cart-item-bottom">
                  <div class="qty-box">
                    <button type="button" data-delta="${item.size}" data-val="-1">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-delta="${item.size}" data-val="1">+</button>
                  </div>
                  <span class="cart-item-price">${fmt(item.qty * TEE_PRICE_PLN)}</span>
                </div>
              </div>
            </div>
          `
        )
        .join('');
    }

    document.getElementById('cart-sub').textContent = fmt(m.subPln);
    document.getElementById('cart-ship').textContent = m.subPln === 0 ? '—' : m.free ? d.cart_free : fmt(m.shipPln);
    document.getElementById('cart-grand').textContent = fmt(m.grandPln);

    const coBtn = document.getElementById('open-checkout-btn');
    coBtn.disabled = m.count === 0;
    coBtn.style.opacity = m.count === 0 ? '0.4' : '1';
  }

  function addToCart(size) {
    const existing = state.cart.find(i => i.size === size);
    if (existing) existing.qty = Math.min(10, existing.qty + 1);
    else state.cart.push({ size, qty: 1 });
    saveState();
    renderCart();
    showToast(t().toast_added(size));
    openOverlay('cart-drawer');
  }

  // ── Overlays ────────────────────────────────────────────────────────────
  const backdrop = document.getElementById('backdrop');

  function closeAll() {
    document.querySelectorAll('.cart-drawer, .dark-modal').forEach(el => el.classList.remove('open'));
    backdrop.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  function openOverlay(id) {
    closeAll();
    backdrop.classList.add('open');
    document.body.classList.add('modal-open');
    document.getElementById(id).classList.add('open');
  }

  // ── Minimal Dark Checkout ───────────────────────────────────────────────
  function renderCheckout() {
    const d = t();
    const m = getTotals();
    const delObj = d.co_deliveries.find(x => x.id === state.delivery) || d.co_deliveries[0];
    const shipPln = m.free ? 0 : delObj.costPln;
    const totalPln = m.subPln + shipPln;

    const body = document.getElementById('checkout-body');
    body.innerHTML = `
      <div>
        <div class="selector-header"><span>${d.co_delivery_head}</span></div>
        <div class="co-options">
          ${d.co_deliveries
            .map(opt => {
              const cost = m.free || opt.costPln === 0 ? d.cart_free : fmt(opt.costPln);
              return `<button type="button" class="co-opt${state.delivery === opt.id ? ' selected' : ''}" data-del="${opt.id}"><span>${opt.name}</span><span>${cost}</span></button>`;
            })
            .join('')}
        </div>
      </div>

      <div>
        <div class="selector-header"><span>${d.co_payment_head}</span></div>
        <div class="co-options">
          ${d.co_payments
            .map(pay => `<button type="button" class="co-opt${state.payment === pay.id ? ' selected' : ''}" data-pay="${pay.id}"><span>${pay.name}</span><span>${state.payment === pay.id ? '●' : '○'}</span></button>`)
            .join('')}
        </div>
      </div>

      <form id="co-form" class="co-grid">
        <div class="co-field">
          <label for="co-name">${d.co_name}</label>
          <input id="co-name" required placeholder="Jan Kowalski">
        </div>
        <div class="co-field">
          <label for="co-email">${d.co_email}</label>
          <input id="co-email" type="email" required placeholder="jan@foggy.dj">
        </div>
        <div class="co-field">
          <label for="co-phone">${d.co_phone}</label>
          <input id="co-phone" required placeholder="+48 500 000 000">
        </div>
        <div class="co-field">
          <label for="co-dest">${state.delivery === 'inpost' ? d.co_dest_locker : d.co_dest_addr}</label>
          <input id="co-dest" required placeholder="${state.delivery === 'inpost' ? 'WAW224M' : 'Warszawa'}">
        </div>
        <div class="co-field full" style="font-size:0.7rem;color:#666;text-transform:none;">${d.co_demo_note}</div>
        <div class="co-field full">
          <button type="submit" class="btn-primary">${d.co_submit(fmt(totalPln))}</button>
        </div>
      </form>
    `;

    body.querySelectorAll('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => { state.delivery = btn.dataset.del; renderCheckout(); });
    });
    body.querySelectorAll('[data-pay]').forEach(btn => {
      btn.addEventListener('click', () => { state.payment = btn.dataset.pay; renderCheckout(); });
    });

    document.getElementById('co-form').addEventListener('submit', e => {
      e.preventDefault();
      const orderNo = `FG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const email = document.getElementById('co-email').value.trim();
      state.cart = [];
      saveState();
      renderCart();
      body.innerHTML = `
        <div style="border:1px solid var(--marathon-yellow);padding:24px;display:flex;flex-direction:column;gap:12px;">
          <div style="font-size:0.72rem;color:var(--marathon-yellow);letter-spacing:2px;">${d.co_confirmed}</div>
          <div style="font-family:var(--font-display);font-size:1.3rem;">#${orderNo}</div>
          <div style="font-size:0.76rem;color:#aaa;text-transform:none;">${email} · ${delObj.name} · ${fmt(totalPln)}</div>
        </div>
        <button type="button" class="btn-secondary" data-close>${d.co_back}</button>
      `;
    });
  }

  // ── Matrix Scramble (exact foggy.dj feel) ───────────────────────────────
  function initMatrix() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
    document.querySelectorAll('.matrix-text').forEach(el => {
      el.addEventListener('mouseenter', () => {
        const orig = el.dataset.value || el.textContent;
        let iter = 0;
        clearInterval(el._iv);
        el._iv = setInterval(() => {
          el.textContent = orig
            .split('')
            .map((ch, idx) => (idx < iter || ch === ' ' ? orig[idx] : chars[Math.floor(Math.random() * chars.length)]))
            .join('');
          if (iter >= orig.length) { clearInterval(el._iv); el.textContent = orig; }
          iter += 0.6;
        }, 28);
      });
    });
  }

  // ── Event Binding ───────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initMatrix();
    applyLang();

    // Language switch
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        saveState();
        applyLang();
      });
    });

    // Currency switch
    document.querySelectorAll('[data-currency]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        saveState();
        applyLang();
      });
    });

    // Size selection
    document.getElementById('size-grid').addEventListener('click', e => {
      const btn = e.target.closest('[data-size]');
      if (!btn) return;
      state.size = btn.dataset.size;
      document.getElementById('selected-size-label').textContent = state.size;
      document.querySelectorAll('.size-btn').forEach(b => b.classList.toggle('active', b === btn));
    });

    // Product image zoom
    document.getElementById('product-zoom-stage').addEventListener('click', e => {
      e.currentTarget.classList.toggle('zoomed');
    });

    // Accordion
    document.getElementById('spec-accordion').addEventListener('click', e => {
      const tr = e.target.closest('[data-acc]');
      if (!tr) return;
      const item = tr.closest('.acc-item');
      const open = item.classList.toggle('open');
      tr.querySelector('span:last-child').textContent = open ? '−' : '+';
    });

    // Add to cart
    document.getElementById('add-to-cart-btn').addEventListener('click', () => addToCart(state.size));
    document.getElementById('open-cart-btn').addEventListener('click', () => openOverlay('cart-drawer'));
    document.getElementById('open-sizing-btn').addEventListener('click', () => openOverlay('sizing-modal'));
    document.getElementById('open-checkout-btn').addEventListener('click', () => {
      if (state.cart.length === 0) return;
      renderCheckout();
      openOverlay('checkout-modal');
    });

    // Cart qty / remove
    document.getElementById('cart-items').addEventListener('click', e => {
      const rem = e.target.closest('[data-remove]');
      if (rem) {
        state.cart = state.cart.filter(i => i.size !== rem.dataset.remove);
        saveState();
        renderCart();
        return;
      }
      const dBtn = e.target.closest('[data-delta]');
      if (dBtn) {
        const item = state.cart.find(i => i.size === dBtn.dataset.delta);
        if (!item) return;
        item.qty += Number(dBtn.dataset.val);
        if (item.qty <= 0) state.cart = state.cart.filter(i => i.size !== item.size);
        else item.qty = Math.min(10, item.qty);
        saveState();
        renderCart();
      }
    });

    // Notify form
    document.getElementById('notify-form').addEventListener('submit', e => {
      e.preventDefault();
      const input = document.getElementById('notify-email');
      const email = input.value.trim();
      if (!email) return;
      document.getElementById('notify-status').textContent = t().notify_ok(email.toUpperCase());
      input.value = '';
    });

    // Global close
    document.addEventListener('click', e => {
      if (e.target.closest('[data-close]') || e.target === backdrop) closeAll();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeAll();
    });
  });
})();
