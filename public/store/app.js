/* ==========================================================================
   FoGGy // STORE — 3D Hero + Full Boxed 3-Product Storefront Controller
   Products: HAT (FG-HAT), BLUZA (FG-HOD), KOSZULKA (FG-TEE)
   Features: Three.js 3D scroll-reactive T-shirt hero, rich product boxes with
             inline sizes & Buy Now / Add to Bag, foggy.dj variable cursors
   ========================================================================== */

import { initHeroTee3D } from './tee3d.js?v=7';

const EUR_RATE = 4.25;
const FREE_SHIPPING_PLN = 350;
const PROMO_CODES = {
  BALCONY10: { percent: 10, label: 'BALCONY10 (-10%)' },
  FOGGYVIP: { percent: 15, label: 'FOGGYVIP (-15%)' }
};

const FOGGY_SYMBOL_PATH =
  'M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z';

// Studio-shaded dark garment mockups matching the uploaded FoGGy tee aesthetic
function createGarmentMockup(type, uid) {
  if (type === 'hat') {
    return `
      <svg class="garment-mockup" viewBox="0 0 260 260" aria-hidden="true">
        <defs>
          <radialGradient id="hatCrown_${uid}" cx="42%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#2c2c30"/>
            <stop offset="55%" stop-color="#171719"/>
            <stop offset="100%" stop-color="#0b0b0c"/>
          </radialGradient>
          <linearGradient id="hatBrim_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#252528"/>
            <stop offset="55%" stop-color="#131315"/>
            <stop offset="100%" stop-color="#09090a"/>
          </linearGradient>
        </defs>
        <ellipse cx="130" cy="202" rx="82" ry="12" fill="rgba(0,0,0,0.65)"/>
        <!-- Crown -->
        <path d="M56 154 C56 96, 86 64, 130 64 C174 64, 204 96, 204 154 Z" fill="url(#hatCrown_${uid})" stroke="#323236" stroke-width="1.4"/>
        <!-- 6-Panel seam lines -->
        <path d="M130 64 L130 154" stroke="rgba(255,255,255,0.08)" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path d="M96 74 C86 102, 82 128, 82 154" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <path d="M164 74 C174 102, 178 128, 178 154" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <!-- Top button -->
        <ellipse cx="130" cy="63" rx="6" ry="3.5" fill="#232326" stroke="#3c3c40" stroke-width="1"/>
        <!-- Curved Visor / Brim -->
        <path d="M46 153 C82 146, 178 146, 214 153 C228 157, 232 169, 220 176 C188 187, 132 189, 76 178 C54 174, 38 164, 46 153 Z" fill="url(#hatBrim_${uid})" stroke="#38383d" stroke-width="1.4"/>
        <path d="M56 164 C104 176, 172 178, 215 167" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="1" stroke-dasharray="4 3"/>
        <!-- Yellow FoGGy 3D Embroidered Emblem -->
        <g transform="translate(107, 108) scale(0.084)">
          <path d="${FOGGY_SYMBOL_PATH}" fill="#feed01"/>
        </g>
      </svg>
    `;
  }

  if (type === 'hoodie') {
    return `
      <svg class="garment-mockup" viewBox="0 0 260 260" aria-hidden="true">
        <defs>
          <linearGradient id="hodBody_${uid}" x1="20%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stop-color="#2a2a2e"/>
            <stop offset="48%" stop-color="#18181b"/>
            <stop offset="100%" stop-color="#0d0d0f"/>
          </linearGradient>
          <linearGradient id="hodSleeve_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#232327"/>
            <stop offset="100%" stop-color="#0e0e10"/>
          </linearGradient>
          <linearGradient id="hodHood_${uid}" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#2f2f34"/>
            <stop offset="100%" stop-color="#121214"/>
          </linearGradient>
        </defs>
        <!-- Hood -->
        <path d="M92 60 C92 30, 168 30, 168 60 L174 74 L86 74 Z" fill="url(#hodHood_${uid})" stroke="#343439" stroke-width="1.4"/>
        <path d="M104 58 C110 42, 150 42, 156 58 C148 70, 112 70, 104 58 Z" fill="#09090a" stroke="#28282d" stroke-width="1.1"/>
        <!-- Left & Right Heavy Sleeves -->
        <path d="M84 68 L44 86 L24 176 L54 182 L68 122 L72 216 L188 216 L192 122 L206 182 L236 176 L216 86 L176 68 Z" fill="url(#hodBody_${uid})" stroke="#343439" stroke-width="1.4" stroke-linejoin="round"/>
        <!-- Dropped shoulder seam shading -->
        <path d="M68 122 L78 76" stroke="rgba(0,0,0,0.45)" stroke-width="2"/>
        <path d="M192 122 L182 76" stroke="rgba(0,0,0,0.45)" stroke-width="2"/>
        <!-- Subtle vertical fabric drape highlights -->
        <path d="M98 112 L94 202" stroke="rgba(255,255,255,0.035)" stroke-width="7" stroke-linecap="round"/>
        <path d="M162 112 L166 202" stroke="rgba(255,255,255,0.03)" stroke-width="6" stroke-linecap="round"/>
        <!-- Kangaroo Pocket -->
        <path d="M90 156 L170 156 L176 194 L84 194 Z" fill="rgba(0,0,0,0.22)" stroke="#2c2c31" stroke-width="1.2"/>
        <!-- Bottom ribbed hem & cuffs -->
        <rect x="72" y="204" width="116" height="12" fill="rgba(0,0,0,0.3)" stroke="#2c2c31" stroke-width="1"/>
        <path d="M26 168 L55 174" stroke="#2f2f34" stroke-width="2"/>
        <path d="M234 168 L205 174" stroke="#2f2f34" stroke-width="2"/>
        <!-- Drawstrings -->
        <path d="M119 72 L117 104" stroke="#3c3c42" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M141 72 L143 104" stroke="#3c3c42" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Yellow FoGGy Chest Emblem -->
        <g transform="translate(109, 102) scale(0.077)">
          <path d="${FOGGY_SYMBOL_PATH}" fill="#feed01"/>
        </g>
      </svg>
    `;
  }

  // Heavyweight Boxy T-Shirt (matching user's uploaded photo)
  return `
    <svg class="garment-mockup" viewBox="0 0 260 260" aria-hidden="true">
      <defs>
        <linearGradient id="teeBody_${uid}" x1="18%" y1="0%" x2="86%" y2="100%">
          <stop offset="0%" stop-color="#2b2b2f"/>
          <stop offset="46%" stop-color="#19191b"/>
          <stop offset="100%" stop-color="#0d0d0f"/>
        </linearGradient>
      </defs>
      <!-- Boxy Oversized Silhouette with Dropped Half-Sleeves -->
      <path d="M96 48 C108 64, 152 64, 164 48 L202 64 L236 128 L198 144 L184 114 L184 222 L76 222 L76 114 L62 144 L24 128 L58 64 Z" fill="url(#teeBody_${uid})" stroke="#35353a" stroke-width="1.4" stroke-linejoin="round"/>
      <!-- Thick 2.8cm Ribbed Crew-Neck Collar -->
      <path d="M94 48 C106 70, 154 70, 166 48 C154 57, 106 57, 94 48 Z" fill="#101012" stroke="#3c3c42" stroke-width="1.6"/>
      <path d="M101 51 C112 63, 148 63, 159 51" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="1.2" stroke-dasharray="2 2"/>
      <!-- Subtle shoulder seams & cotton drape shadows -->
      <path d="M62 72 L76 114" stroke="rgba(0,0,0,0.42)" stroke-width="1.6"/>
      <path d="M198 72 L184 114" stroke="rgba(0,0,0,0.42)" stroke-width="1.6"/>
      <path d="M96 92 L92 210" stroke="rgba(255,255,255,0.032)" stroke-width="8" stroke-linecap="round"/>
      <path d="M164 96 L168 210" stroke="rgba(255,255,255,0.025)" stroke-width="7" stroke-linecap="round"/>
      <!-- Twin-needle bottom hem -->
      <line x1="78" y1="214" x2="182" y2="214" stroke="rgba(255,255,255,0.07)" stroke-width="1" stroke-dasharray="4 3"/>
      <!-- Exact Yellow FoGGy Chest Symbol from user's mockup -->
      <g transform="translate(107, 96) scale(0.084)">
        <path d="${FOGGY_SYMBOL_PATH}" fill="#feed01"/>
      </g>
    </svg>
  `;
}

const PRODUCTS = [
  {
    id: 'hat',
    index: '01',
    sku: 'FG-HAT',
    gsm: '320 GSM',
    pricePln: 119,
    sizes: ['ONE SIZE'],
    defaultSize: 'ONE SIZE',
    pl: {
      cardName: 'FOGGY HAT',
      shortName: 'HAT',
      cursorLabel: '[ ZOBACZ // HAT ]',
      cardDesc: 'Czarna czapka 6-panel z ciężkiej bawełny szczotkowanej z wypukłym haftem 3D #FEED01.',
      tags: ['320 GSM', 'HAFT 3D', 'ONE SIZE'],
      desc: 'Czarna czapka 6-panel z grubo tkanej bawełny szczotkowanej. Minimalistyczny haft 3D z symbolem FoGGy w kolorze #FEED01 oraz metalowa klamra z regulacją obwodu.',
      specs: [
        '100% ciężka bawełna czesana 320 GSM',
        'Haft 3D wysokiej gęstości (#FEED01)',
        'Uniwersalny rozmiar 54–61 cm z metalową klamrą'
      ],
      views: [
        { code: '01', label: 'PRZÓD', note: 'WIDOK PRZEDNI // HAFT 3D' },
        { code: '02', label: 'TYŁ', note: 'REGULACJA // METALOWA KLAMRA' },
        { code: '03', label: 'DETAL', note: 'STRUKTURA TKANINY I METKA' }
      ]
    },
    en: {
      cardName: 'FOGGY HAT',
      shortName: 'HAT',
      cursorLabel: '[ VIEW // HAT ]',
      cardDesc: 'Black 6-panel cap in heavyweight brushed cotton twill with raised #FEED01 3D embroidery.',
      tags: ['320 GSM', '3D EMBROIDERY', 'ONE SIZE'],
      desc: 'Black 6-panel cap crafted from heavy brushed cotton twill. Minimalist 3D FoGGy emblem embroidery in #FEED01 and matte metal clasp adjustment.',
      specs: [
        '100% heavyweight brushed cotton 320 GSM',
        'High-density 3D embroidery (#FEED01)',
        'One size (54–61 cm) with adjustable rear clasp'
      ],
      views: [
        { code: '01', label: 'FRONT', note: 'FRONT VIEW // 3D EMBROIDERY' },
        { code: '02', label: 'BACK', note: 'ADJUSTABLE METAL CLASP' },
        { code: '03', label: 'DETAIL', note: 'TWILL WEAVE & WOVEN LABEL' }
      ]
    }
  },
  {
    id: 'hoodie',
    index: '02',
    sku: 'FG-HOD',
    gsm: '480 GSM',
    pricePln: 329,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    pl: {
      cardName: 'FOGGY HOODIE',
      shortName: 'BLUZA',
      cursorLabel: '[ ZOBACZ // BLUZA ]',
      cardDesc: 'Ciężka bluza boxy z kapturem 480 GSM szyta w Polsce. Podwójny kaptur i sitodruk HD #FEED01.',
      tags: ['480 GSM', 'BOXY FIT', 'POLSKA'],
      desc: 'Ciężka bluza boxy z kapturem uszyta w Polsce z 100% bawełny pętelkowej 480 GSM. Obniżona linia ramion, podwójny kaptur i sitodruk HD #FEED01.',
      specs: [
        '100% bawełna pętelkowa 480 GSM (Polska)',
        'Krój boxy oversized, podwójny kaptur',
        'Trwały sitodruk HD w kolorze #FEED01'
      ],
      views: [
        { code: '01', label: 'PRZÓD', note: 'WIDOK PRZEDNI // 480 GSM' },
        { code: '02', label: 'TYŁ', note: 'GRAFIKA #BALCONYBOY' },
        { code: '03', label: 'DETAL', note: 'ŚCIĄGACZE I SITODRUK HD' }
      ]
    },
    en: {
      cardName: 'FOGGY HOODIE',
      shortName: 'HOODIE',
      cursorLabel: '[ VIEW // HOODIE ]',
      cardDesc: 'Heavyweight 480 GSM boxy hoodie made in Poland. Double-lined hood and #FEED01 HD print.',
      tags: ['480 GSM', 'BOXY FIT', 'POLAND'],
      desc: 'Heavyweight boxy hoodie cut and sewn in Poland from 480 GSM 100% French terry cotton. Dropped shoulders, double-lined hood, and HD #FEED01 screenprint.',
      specs: [
        '100% 480 GSM French terry (Made in Poland)',
        'Boxy oversized cut, double-lined hood',
        'High-density #FEED01 screenprint'
      ],
      views: [
        { code: '01', label: 'FRONT', note: 'FRONT VIEW // 480 GSM' },
        { code: '02', label: 'BACK', note: '#BALCONYBOY BACK GRAPHIC' },
        { code: '03', label: 'DETAIL', note: 'RIBBED CUFFS & HD PRINT' }
      ]
    }
  },
  {
    id: 'tee',
    index: '03',
    sku: 'FG-TEE',
    gsm: '280 GSM',
    pricePln: 179,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    pl: {
      cardName: 'FOGGY TEE',
      shortName: 'KOSZULKA',
      cursorLabel: '[ ZOBACZ // KOSZULKA ]',
      cardDesc: 'Ciężka koszulka boxy 280 GSM z grubym ściągaczem 2.8 cm i centralnym symbolem FoGGy #FEED01.',
      tags: ['280 GSM', 'BOXY FIT', 'POLSKA'],
      desc: 'Ciężki T-shirt o kroju boxy z 100% bawełny czesanej 280 GSM. Gruby ściągacz pod szyją 2.8 cm, obniżona linia ramion i trwały sitodruk HD #FEED01.',
      specs: [
        '100% bawełna czesana 280 GSM (Polska)',
        'Krój boxy oversized, gruby ściągacz 2.8 cm',
        'Sitodruk wysokiej gęstości (#FEED01)'
      ],
      views: [
        { code: '01', label: 'PRZÓD', note: 'WIDOK PRZEDNI // 280 GSM' },
        { code: '02', label: 'TYŁ', note: 'TYŁ KOSZULKI // #BALCONYBOY' },
        { code: '03', label: 'DETAL', note: 'BAWEŁNA 280 GSM I METKA' }
      ]
    },
    en: {
      cardName: 'FOGGY TEE',
      shortName: 'T-SHIRT',
      cursorLabel: '[ VIEW // T-SHIRT ]',
      cardDesc: 'Heavyweight 280 GSM boxy T-shirt with thick 2.8 cm ribbed collar and centered #FEED01 symbol.',
      tags: ['280 GSM', 'BOXY FIT', 'POLAND'],
      desc: 'Heavyweight boxy T-shirt crafted in Poland from 100% 280 GSM combed cotton. Structured 2.8 cm ribbed collar, dropped shoulders, and HD #FEED01 print.',
      specs: [
        '100% 280 GSM combed cotton (Made in Poland)',
        'Boxy oversized cut, 2.8 cm thick collar',
        'High-density #FEED01 screenprint'
      ],
      views: [
        { code: '01', label: 'FRONT', note: 'FRONT VIEW // 280 GSM' },
        { code: '02', label: 'BACK', note: 'BACK VIEW // #BALCONYBOY' },
        { code: '03', label: 'DETAIL', note: '280 GSM COTTON & NECK TAG' }
      ]
    }
  }
];

const I18N = {
  pl: {
    page_title: 'FoGGy // STORE',
    nav_cart: 'KOSZYK',
    hero_kicker: 'DROP 01 // #BALCONYBOY — OFICJALNY MERCH',
    hero_3d_hint: '3D MOCKUP // SCROLL = OBRÓT',
    hero_cursor_3d: '[ 3D // OBRÓĆ ]',
    hero_sub_title: 'FOGGY OFFICIAL APPAREL // 2026',
    hero_sub_desc: 'Limitowana kapsuła — ciężka bawełna szyta w Polsce, nadruk #FEED01 i wysyłka w 24h z Warszawy.',
    hero_cta: 'ZOBACZ KOLEKCJĘ [↓]',
    sec_title: 'KOLEKCJA FOGGY',
    perk_1: 'WYSYŁKA 24H',
    perk_2: 'INPOST & DPD',
    perk_3: 'BLIK · P24 · APPLE PAY',
    perk_free: (amt) => `DARMOWA DOSTAWA OD ${amt}`,
    in_stock: 'DOSTĘPNY',
    zoom_hint: '[ PODGLĄD ↗ ]',
    tax_note: 'Zawiera VAT · Wysyłka 24h',
    size_label: 'ROZMIAR',
    size_guide_btn: 'TABELA ROZMIARÓW',
    card_buy_now: 'KUP TERAZ',
    card_add_cart: '+ KOSZYK',
    card_details: 'SZCZEGÓŁY I GALERIA [↗]',
    btn_add_cart: 'DODAJ DO KOSZYKA',
    btn_buy_now: 'KUP TERAZ [→]',
    close_cursor: '[ ZAMKNIJ ]',
    remove_cursor: '[ USUŃ ]',
    pol_sizing: 'ROZMIARY',
    pol_shipping: 'DOSTAWA I PŁATNOŚCI',
    pol_returns: 'ZWROTY',
    pol_terms: 'REGULAMIN',
    order_title: 'KOSZYK',
    order_title_checkout: 'ZAMÓWIENIE',
    order_sub_cart: 'Sprawdź wybrane produkty przed przejściem dalej',
    order_sub_checkout: 'Wypełnij dane dostawy i wybierz płatność',
    order_sub_done: 'Dziękujemy za złożenie zamówienia',
    step_1: '01 // KOSZYK',
    step_2: '02 // DANE I PŁATNOŚĆ',
    ship_unlocked: 'Odblokowano <strong>darmową dostawę</strong>.',
    ship_remaining: (amt) => `Dodaj produkty za <strong>${amt}</strong> do darmowej dostawy.`,
    cart_empty_title: 'Koszyk jest pusty.',
    cart_empty_sub: 'Wybierz produkt ze sklepu FoGGy, aby rozpocząć zamówienie.',
    cart_empty_btn: 'WRÓĆ DO PRODUKTÓW',
    cart_size_lbl: 'Rozmiar',
    promo_placeholder: 'Kod rabatowy (np. BALCONY10)',
    promo_btn: 'ZASTOSUJ',
    promo_ok: (lbl) => `Zastosowano kod: ${lbl}`,
    promo_err: 'Nieprawidłowy kod rabatowy.',
    sum_products: 'Produkty',
    sum_discount: 'Rabat',
    sum_shipping: 'Dostawa',
    sum_free: '0 PLN (Gratis)',
    sum_free_eur: '0 EUR (Free)',
    sum_total: 'Do zapłaty',
    btn_go_checkout: 'PRZEJDŹ DO ZAMÓWIENIA [→]',
    btn_back_cart: '← Wróć do koszyka',
    grp_customer: '1. DANE ODBIORCY',
    lbl_name: 'Imię i nazwisko',
    ph_name: 'Jan Kowalski',
    lbl_email: 'Adres e-mail',
    ph_email: 'jan.kowalski@email.com',
    lbl_phone: 'Numer telefonu',
    ph_phone: '+48 500 000 000',
    grp_delivery: '2. SPOSÓB DOSTAWY',
    deliveries: [
      { id: 'inpost', title: 'InPost Paczkomat 24/7 (Furgonetka)', sub: 'Dostawa w 24h do wybranego automatu', costPln: 15 },
      { id: 'dpd', title: 'Kurier DPD Door-to-Door (Furgonetka)', sub: 'Dostawa pod wskazany adres (PL / UE)', costPln: 19 }
    ],
    lbl_locker: 'Kod Paczkomatu',
    ph_locker: 'np. WAW224M',
    lbl_address: 'Ulica, numer, kod pocztowy i miasto',
    ph_address: 'ul. Mokotowska 12/4, 00-561 Warszawa',
    grp_payment: '3. PŁATNOŚĆ (PRZELEWY24)',
    payments: [
      { id: 'blik', title: 'BLIK — Przelewy24', sub: 'Natychmiastowe potwierdzenie kodem 6-cyfrowym' },
      { id: 'card', title: 'Apple Pay / Karta — Przelewy24', sub: 'Visa, Mastercard, Apple Pay, Google Pay' },
      { id: 'p24', title: 'Szybki przelew — Przelewy24', sub: 'Przekierowanie do bezpiecznej bramki Przelewy24' }
    ],
    btn_place_order: (tot) => `ZŁÓŻ ZAMÓWIENIE — ${tot}`,
    done_kicker: 'POTWIERDZENIE ZAMÓWIENIA',
    done_thanks: 'Zamówienie zostało przyjęte. Potwierdzenie oraz numer śledzenia wyślemy na Twój adres e-mail.',
    done_recipient: 'Odbiorca',
    done_delivery: 'Dostawa',
    done_payment: 'Płatność',
    done_total: 'Kwota',
    done_close: 'WRÓĆ DO SKLEPU',
    toast_added: (name, size) => `DODANO // ${name} (${size})`,
    info: {
      sizing: {
        title: 'TABELA ROZMIARÓW (CM)',
        html: `
          <p>Krój boxy oversized — zalecamy wybór swojego standardowego rozmiaru. Tolerancja pomiaru +/- 1,5 cm.</p>
          <h4>KOSZULKA (280 GSM)</h4>
          <table class="spec-table">
            <thead><tr><th>ROZMIAR</th><th>SZEROKOŚĆ</th><th>DŁUGOŚĆ</th><th>RĘKAW</th></tr></thead>
            <tbody>
              <tr><td>S</td><td>56 cm</td><td>70 cm</td><td>22 cm</td></tr>
              <tr><td>M</td><td>59 cm</td><td>73 cm</td><td>23 cm</td></tr>
              <tr><td>L</td><td>62 cm</td><td>76 cm</td><td>24 cm</td></tr>
              <tr><td>XL</td><td>65 cm</td><td>79 cm</td><td>25 cm</td></tr>
            </tbody>
          </table>
          <h4>BLUZA (480 GSM)</h4>
          <table class="spec-table">
            <thead><tr><th>ROZMIAR</th><th>SZEROKOŚĆ</th><th>DŁUGOŚĆ</th><th>RĘKAW</th></tr></thead>
            <tbody>
              <tr><td>S</td><td>60 cm</td><td>67 cm</td><td>58 cm</td></tr>
              <tr><td>M</td><td>63 cm</td><td>70 cm</td><td>60 cm</td></tr>
              <tr><td>L</td><td>66 cm</td><td>73 cm</td><td>62 cm</td></tr>
              <tr><td>XL</td><td>69 cm</td><td>76 cm</td><td>64 cm</td></tr>
            </tbody>
          </table>
          <h4>HAT (ONE SIZE)</h4>
          <p>Regulacja obwodu głowy 54–61 cm (metalowa klamra z tyłu).</p>
        `
      },
      shipping: {
        title: 'DOSTAWA I PŁATNOŚCI',
        html: `
          <p><strong>Wysyłka 24h:</strong> Zamówienia złożone do 14:00 w dni robocze nadajemy tego samego dnia z Warszawy.</p>
          <p><strong>Koszty:</strong> InPost Paczkomat 24/7 — 15 PLN, Kurier DPD — 19 PLN. Od 350 PLN dostawa jest darmowa.</p>
          <p><strong>Płatności:</strong> BLIK, Apple Pay, Google Pay, karty płatnicze oraz Przelewy24.</p>
        `
      },
      returns: {
        title: 'ZWROTY I WYMIANY',
        html: `
          <p>Masz 14 dni kalendarzowych od odbioru przesyłki na zwrot lub wymianę rozmiaru bez podawania przyczyny.</p>
          <p>Napisz na <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a> podając numer zamówienia.</p>
        `
      },
      terms: {
        title: 'REGULAMIN SKLEPU',
        html: `
          <p>Oficjalny sklep internetowy marki FoGGy. Wszystkie ceny są cenami brutto (zawierają VAT).</p>
          <p>Kontakt: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a>.</p>
        `
      }
    }
  },

  en: {
    page_title: 'FoGGy // STORE',
    nav_cart: 'BAG',
    hero_kicker: 'DROP 01 // #BALCONYBOY — OFFICIAL MERCH',
    hero_3d_hint: '3D MOCKUP // SCROLL = SPIN',
    hero_cursor_3d: '[ 3D // DRAG ]',
    hero_sub_title: 'FOGGY OFFICIAL APPAREL // 2026',
    hero_sub_desc: 'Limited capsule — heavyweight cotton sewn in Poland, #FEED01 print, 24h dispatch from Warsaw.',
    hero_cta: 'SHOP COLLECTION [↓]',
    sec_title: 'FOGGY COLLECTION',
    perk_1: '24H DISPATCH',
    perk_2: 'INPOST & DPD',
    perk_3: 'BLIK · P24 · APPLE PAY',
    perk_free: (amt) => `FREE SHIPPING OVER ${amt}`,
    in_stock: 'IN STOCK',
    zoom_hint: '[ PREVIEW ↗ ]',
    tax_note: 'VAT included · Ships within 24h',
    size_label: 'SIZE',
    size_guide_btn: 'SIZE GUIDE',
    card_buy_now: 'BUY NOW',
    card_add_cart: '+ BAG',
    card_details: 'DETAILS & GALLERY [↗]',
    btn_add_cart: 'ADD TO BAG',
    btn_buy_now: 'BUY NOW [→]',
    close_cursor: '[ CLOSE ]',
    remove_cursor: '[ REMOVE ]',
    pol_sizing: 'SIZING',
    pol_shipping: 'SHIPPING & PAY',
    pol_returns: 'RETURNS',
    pol_terms: 'TERMS',
    order_title: 'BAG',
    order_title_checkout: 'ORDER',
    order_sub_cart: 'Review your selected pieces before checkout',
    order_sub_checkout: 'Enter delivery details and select payment',
    order_sub_done: 'Thank you for your order',
    step_1: '01 // BAG',
    step_2: '02 // DELIVERY & PAY',
    ship_unlocked: '<strong>Free shipping</strong> unlocked.',
    ship_remaining: (amt) => `Add <strong>${amt}</strong> more to unlock free shipping.`,
    cart_empty_title: 'Your bag is empty.',
    cart_empty_sub: 'Select a piece from FoGGy Store to start your order.',
    cart_empty_btn: 'BACK TO STORE',
    cart_size_lbl: 'Size',
    promo_placeholder: 'Promo code (e.g. BALCONY10)',
    promo_btn: 'APPLY',
    promo_ok: (lbl) => `Promo applied: ${lbl}`,
    promo_err: 'Invalid promo code.',
    sum_products: 'Subtotal',
    sum_discount: 'Discount',
    sum_shipping: 'Shipping',
    sum_free: '0 PLN (Free)',
    sum_free_eur: '0 EUR (Free)',
    sum_total: 'Total',
    btn_go_checkout: 'CONTINUE TO CHECKOUT [→]',
    btn_back_cart: '← Back to bag',
    grp_customer: '1. RECIPIENT DETAILS',
    lbl_name: 'Full name',
    ph_name: 'John Smith',
    lbl_email: 'Email address',
    ph_email: 'john@email.com',
    lbl_phone: 'Phone number',
    ph_phone: '+48 500 000 000',
    grp_delivery: '2. DELIVERY METHOD',
    deliveries: [
      { id: 'inpost', title: 'InPost Locker 24/7 (Furgonetka)', sub: '24h delivery to your chosen parcel locker', costPln: 15 },
      { id: 'dpd', title: 'DPD Courier Door-to-Door (Furgonetka)', sub: 'Tracked delivery across Poland & EU', costPln: 19 }
    ],
    lbl_locker: 'Parcel Locker Code',
    ph_locker: 'e.g. WAW224M',
    lbl_address: 'Street, postal code & city',
    ph_address: 'Mokotowska 12/4, 00-561 Warsaw',
    grp_payment: '3. PAYMENT (PRZELEWY24)',
    payments: [
      { id: 'blik', title: 'BLIK — Przelewy24', sub: 'Instant 6-digit mobile code confirmation' },
      { id: 'card', title: 'Apple Pay / Card — Przelewy24', sub: 'Visa, Mastercard, Apple Pay, Google Pay' },
      { id: 'p24', title: 'Instant Transfer — Przelewy24', sub: 'Redirect to secure Przelewy24 checkout' }
    ],
    btn_place_order: (tot) => `PLACE ORDER — ${tot}`,
    done_kicker: 'ORDER CONFIRMATION',
    done_thanks: 'Your order has been received. Confirmation and tracking details will be sent to your email.',
    done_recipient: 'Recipient',
    done_delivery: 'Delivery',
    done_payment: 'Payment',
    done_total: 'Total',
    done_close: 'RETURN TO STORE',
    toast_added: (name, size) => `ADDED // ${name} (${size})`,
    info: {
      sizing: {
        title: 'SIZE GUIDE (CM)',
        html: `
          <p>Boxy oversized fit — choose your regular size for the intended drape. Tolerance +/- 1.5 cm.</p>
          <h4>T-SHIRT (280 GSM)</h4>
          <table class="spec-table">
            <thead><tr><th>SIZE</th><th>CHEST</th><th>LENGTH</th><th>SLEEVE</th></tr></thead>
            <tbody>
              <tr><td>S</td><td>56 cm</td><td>70 cm</td><td>22 cm</td></tr>
              <tr><td>M</td><td>59 cm</td><td>73 cm</td><td>23 cm</td></tr>
              <tr><td>L</td><td>62 cm</td><td>76 cm</td><td>24 cm</td></tr>
              <tr><td>XL</td><td>65 cm</td><td>79 cm</td><td>25 cm</td></tr>
            </tbody>
          </table>
          <h4>HOODIE (480 GSM)</h4>
          <table class="spec-table">
            <thead><tr><th>SIZE</th><th>CHEST</th><th>LENGTH</th><th>SLEEVE</th></tr></thead>
            <tbody>
              <tr><td>S</td><td>60 cm</td><td>67 cm</td><td>58 cm</td></tr>
              <tr><td>M</td><td>63 cm</td><td>70 cm</td><td>60 cm</td></tr>
              <tr><td>L</td><td>66 cm</td><td>73 cm</td><td>62 cm</td></tr>
              <tr><td>XL</td><td>69 cm</td><td>76 cm</td><td>64 cm</td></tr>
            </tbody>
          </table>
          <h4>HAT (ONE SIZE)</h4>
          <p>Adjustable circumference 54–61 cm with matte metal rear clasp.</p>
        `
      },
      shipping: {
        title: 'SHIPPING & PAYMENTS',
        html: `
          <p><strong>24h Dispatch:</strong> Orders placed before 14:00 CET on business days ship the same day from Warsaw.</p>
          <p><strong>Rates:</strong> InPost Locker — 15 PLN, DPD Courier — 19 PLN. Free shipping over 350 PLN / 82 EUR.</p>
          <p><strong>Payments:</strong> BLIK, Apple Pay, Google Pay, Visa/Mastercard, and Przelewy24.</p>
        `
      },
      returns: {
        title: 'RETURNS & EXCHANGES',
        html: `
          <p>You have 14 calendar days from delivery to return or exchange your size with no questions asked.</p>
          <p>Email <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a> with your order number.</p>
        `
      },
      terms: {
        title: 'STORE TERMS',
        html: `
          <p>Official online store of FoGGy. All displayed prices include VAT.</p>
          <p>Support: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a>.</p>
        `
      }
    }
  }
};

function safeParse(str, fb) {
  try { return str ? JSON.parse(str) : fb; } catch { return fb; }
}

function findProductBySku(sku) {
  return PRODUCTS.find(p => p.sku === sku) || PRODUCTS.find(p => p.sku === 'FG-TEE');
}

function findProductById(id) {
  return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
}

function normalizeCart(raw) {
  if (!Array.isArray(raw)) return [];
  const valid = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const prod = item.sku ? PRODUCTS.find(p => p.sku === item.sku) : PRODUCTS.find(p => p.sku === 'FG-TEE');
    if (!prod) continue;
    const size = prod.sizes.includes(item.size) ? item.size : prod.defaultSize;
    const qty = Math.max(1, Math.min(10, Math.floor(Number(item.qty) || 1)));
    const existing = valid.find(v => v.sku === prod.sku && v.size === size);
    if (existing) existing.qty = Math.min(10, existing.qty + qty);
    else valid.push({ sku: prod.sku, size, qty });
  }
  return valid;
}

const state = {
  lang: localStorage.getItem('foggy_v3_lang') === 'en' ? 'en' : 'pl',
  currency: localStorage.getItem('foggy_v3_currency') === 'EUR' ? 'EUR' : 'PLN',
  cart: normalizeCart(safeParse(localStorage.getItem('foggy_v4_cart') || localStorage.getItem('foggy_v3_cart'), [])),
  promo: localStorage.getItem('foggy_v3_promo') || '',
  cardSizes: { hat: 'ONE SIZE', hoodie: 'L', tee: 'L' },
  activeProductId: null,
  modalViewIdx: 0,
  modalSize: 'L',
  modalQty: 1,
  orderStep: 'cart',
  delivery: 'inpost',
  payment: 'blik',
  form: { name: '', email: '', phone: '', locker: '', address: '' },
  lastOrder: null
};

function save() {
  localStorage.setItem('foggy_v3_lang', state.lang);
  localStorage.setItem('foggy_v3_currency', state.currency);
  localStorage.setItem('foggy_v4_cart', JSON.stringify(state.cart));
  localStorage.setItem('foggy_v3_promo', state.promo);
}

function t() { return I18N[state.lang] || I18N.pl; }
function pLocale(prod) { return prod[state.lang] || prod.pl; }
function fmt(pln) {
  return state.currency === 'EUR' ? `${Math.round(pln / EUR_RATE)} EUR` : `${Math.round(pln)} PLN`;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

// ── Render 3 Rich Boxed Product Cards ─────────────────────────────────────
function renderProductsGrid() {
  const d = t();
  const grid = document.getElementById('products-grid');
  grid.innerHTML = PRODUCTS.map(prod => {
    const lp = pLocale(prod);
    const selSize = state.cardSizes[prod.id] || prod.defaultSize;
    const isSingle = prod.sizes.length === 1;
    return `
      <article class="product-card" data-card-id="${prod.id}">
        <div
          class="product-frame"
          role="button"
          tabindex="0"
          data-open-product="${prod.id}"
          data-cursor-mode="cursor-scan"
          data-cursor-text="${lp.cursorLabel}"
          aria-label="${lp.cardName} — ${d.card_details}"
        >
          <div class="frame-corner tl"></div>
          <div class="frame-corner tr"></div>
          <div class="frame-corner bl"></div>
          <div class="frame-corner br"></div>

          <div class="frame-top-bar">
            <span class="frame-index">${prod.index} // ${prod.sku}</span>
            <span class="frame-stock-pill"><span class="status-dot"></span>${d.in_stock}</span>
          </div>

          <div class="frame-visual">
            ${createGarmentMockup(prod.id, `card_${prod.id}`)}
          </div>

          <div class="frame-bottom-bar">
            <span class="frame-gsm">${prod.gsm}</span>
            <span class="frame-zoom-hint">${d.zoom_hint}</span>
          </div>
        </div>

        <div class="product-body">
          <div class="product-head-row">
            <div class="product-title-wrap">
              <span class="product-sku">${prod.sku} // ${lp.shortName}</span>
              <h3 class="product-name">${lp.cardName}</h3>
            </div>
            <div class="product-price">${fmt(prod.pricePln)}</div>
          </div>

          <p class="product-desc">${lp.cardDesc}</p>

          <div class="product-tags">
            ${lp.tags.map(tag => `<span class="product-tag">${tag}</span>`).join('')}
          </div>

          <div class="card-size-block">
            <div class="card-size-head">
              <span>${d.size_label}: <strong>${selSize}</strong></span>
              <button type="button" class="link-underline snappy" data-open-info="sizing">${d.size_guide_btn}</button>
            </div>
            <div class="card-size-row${isSingle ? ' single' : ''}">
              ${prod.sizes.map(sz => `
                <button
                  type="button"
                  class="card-size-btn snappy${sz === selSize ? ' active' : ''}"
                  data-card-size="${prod.id}::${sz}"
                >${sz}</button>
              `).join('')}
            </div>
          </div>

          <div class="card-actions">
            <div class="card-actions-row">
              <button type="button" class="card-btn-buy snappy" data-card-buy="${prod.id}">${d.card_buy_now}</button>
              <button type="button" class="card-btn-cart snappy" data-card-add="${prod.id}">${d.card_add_cart}</button>
            </div>
            <button type="button" class="card-details-link snappy" data-open-product="${prod.id}">${d.card_details}</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ── Product Quick-View Modal ──────────────────────────────────────────────
function openProductModal(productId) {
  const prod = findProductById(productId);
  state.activeProductId = prod.id;
  state.modalViewIdx = 0;
  state.modalSize = state.cardSizes[prod.id] || prod.defaultSize;
  state.modalQty = 1;
  renderProductModal();
  closeOverlays(false);
  backdrop.classList.add('open');
  document.body.classList.add('modal-open');
  document.getElementById('product-modal').classList.add('open');
}

function renderProductModal() {
  if (!state.activeProductId) return;
  const prod = findProductById(state.activeProductId);
  const lp = pLocale(prod);
  const d = t();
  const view = lp.views[state.modalViewIdx] || lp.views[0];
  const isSingleSize = prod.sizes.length === 1;

  const container = document.getElementById('pm-content');
  container.innerHTML = `
    <div class="pm-gallery">
      <div class="pm-stage" data-cursor-mode="cursor-scan" data-cursor-text="[ ${prod.sku} // ${view.code} ]">
        <div class="corner tl"></div>
        <div class="corner tr"></div>
        <div class="corner bl"></div>
        <div class="corner br"></div>
        <div class="pm-stage-visual">
          ${createGarmentMockup(prod.id, `modal_${prod.id}_${state.modalViewIdx}`)}
        </div>
        <div class="pm-stage-caption">
          <span><strong>${view.code}</strong> / 0${lp.views.length}</span>
          <span>${view.note}</span>
        </div>
      </div>
      <div class="pm-thumbs">
        ${lp.views.map((v, idx) => `
          <button type="button" class="pm-thumb-btn snappy${idx === state.modalViewIdx ? ' active' : ''}" data-pm-view="${idx}">
            ${v.code} // ${v.label}
          </button>
        `).join('')}
      </div>
    </div>

    <div class="pm-info">
      <div class="pm-meta-top">
        <span>${prod.index} // ${prod.sku}</span>
        <span class="pm-stock"><span class="status-dot"></span>${d.in_stock}</span>
      </div>

      <div>
        <h2 class="pm-title" id="pm-title">${lp.cardName}</h2>
        <div class="pm-price-row">
          <span class="pm-price">${fmt(prod.pricePln)}</span>
          <span class="pm-vat">${d.tax_note}</span>
        </div>
      </div>

      <p class="pm-desc">${lp.desc}</p>

      <ul class="pm-specs">
        ${lp.specs.map(s => `<li>${s}</li>`).join('')}
      </ul>

      <div>
        <div class="field-head">
          <span>${d.size_label}: <strong>${state.modalSize}</strong></span>
          <button type="button" class="link-underline snappy" data-open-info="sizing">${d.size_guide_btn}</button>
        </div>
        <div class="size-grid${isSingleSize ? ' single' : ''}">
          ${prod.sizes.map(sz => `
            <button type="button" class="size-btn snappy${sz === state.modalSize ? ' active' : ''}" data-pm-size="${sz}">${sz}</button>
          `).join('')}
        </div>
      </div>

      <div class="pm-actions">
        <div class="purchase-row">
          <div class="qty-stepper" aria-label="Ilość">
            <button type="button" class="snappy" id="pm-qty-minus" aria-label="Zmniejsz ilość">−</button>
            <span id="pm-qty-val">${state.modalQty}</span>
            <button type="button" class="snappy" id="pm-qty-plus" aria-label="Zwiększ ilość">+</button>
          </div>
          <button type="button" class="btn-yellow snappy" id="pm-add-btn">${d.btn_add_cart}</button>
        </div>
        <button type="button" class="btn-ghost snappy" id="pm-buy-btn" style="width:100%;">${d.btn_buy_now}</button>
      </div>
    </div>
  `;
}

// ── Cart Totals & Order Drawer ────────────────────────────────────────────
function getTotals() {
  const d = t();
  let count = 0;
  let subPln = 0;
  for (const item of state.cart) {
    const prod = findProductBySku(item.sku);
    count += item.qty;
    subPln += item.qty * prod.pricePln;
  }
  const promoObj = PROMO_CODES[state.promo];
  const discPln = promoObj ? Math.round((subPln * promoObj.percent) / 100) : 0;
  const afterDisc = Math.max(0, subPln - discPln);
  const delObj = d.deliveries.find(x => x.id === state.delivery) || d.deliveries[0];
  const free = afterDisc === 0 || afterDisc >= FREE_SHIPPING_PLN || delObj.costPln === 0;
  const shipPln = afterDisc === 0 ? 0 : free ? 0 : delObj.costPln;
  const grandPln = afterDisc + shipPln;
  return { count, subPln, promoObj, discPln, afterDisc, delObj, free, shipPln, grandPln };
}

function syncHudCart() {
  const m = getTotals();
  document.getElementById('hud-count').textContent = m.count;
  document.getElementById('open-order-btn').classList.toggle('has-items', m.count > 0);
}

function addItem(sku, size, qty, goStep = 'cart') {
  const prod = findProductBySku(sku);
  const existing = state.cart.find(i => i.sku === prod.sku && i.size === size);
  if (existing) existing.qty = Math.min(10, existing.qty + qty);
  else state.cart.push({ sku: prod.sku, size, qty });
  save();
  syncHudCart();
  showToast(t().toast_added(pLocale(prod).cardName, size));
  openOrderDrawer(goStep);
}

function renderOrderDrawer() {
  const d = t();
  const m = getTotals();
  syncHudCart();

  const titleEl = document.getElementById('order-drawer-title');
  const subEl = document.getElementById('order-drawer-sub');
  const stepsEl = document.getElementById('order-steps');
  const bodyEl = document.getElementById('order-body');
  const footEl = document.getElementById('order-foot');

  document.getElementById('tab-step-cart').textContent = `${d.step_1} [${m.count}]`;
  document.getElementById('tab-step-checkout').textContent = d.step_2;
  document.getElementById('tab-step-cart').classList.toggle('active', state.orderStep === 'cart');
  document.getElementById('tab-step-checkout').classList.toggle('active', state.orderStep === 'checkout');

  stepsEl.style.display = state.orderStep === 'done' ? 'none' : 'grid';
  titleEl.textContent = state.orderStep === 'cart' ? d.order_title : d.order_title_checkout;

  const freeShipText = state.currency === 'EUR' ? d.sum_free_eur : d.sum_free;

  if (state.orderStep === 'cart') {
    subEl.textContent = d.order_sub_cart;

    if (state.cart.length === 0) {
      bodyEl.innerHTML = `
        <div class="order-empty">
          <div style="font-weight:600;color:#fff;font-size:0.96rem;">${d.cart_empty_title}</div>
          <div>${d.cart_empty_sub}</div>
          <button type="button" class="btn-yellow snappy" data-close style="margin-top:6px;">${d.cart_empty_btn}</button>
        </div>
      `;
      footEl.innerHTML = '';
      return;
    }

    const pct = Math.min(100, Math.round((m.afterDisc / FREE_SHIPPING_PLN) * 100));
    const rem = Math.max(0, FREE_SHIPPING_PLN - m.afterDisc);
    const shipBarMsg = m.afterDisc >= FREE_SHIPPING_PLN ? d.ship_unlocked : d.ship_remaining(fmt(rem));

    bodyEl.innerHTML = `
      <div class="ship-progress">
        <div class="ship-progress-text">${shipBarMsg}</div>
        <div class="ship-track"><div class="ship-fill" style="width:${pct}%;"></div></div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        ${state.cart.map((item, idx) => {
          const prod = findProductBySku(item.sku);
          const lp = pLocale(prod);
          const key = `${item.sku}::${item.size}`;
          return `
            <div class="cart-item-row">
              <div class="cart-thumb-ph">${createGarmentMockup(prod.id, `cart_${idx}`)}</div>
              <div class="cart-item-content">
                <div class="cart-item-top">
                  <span class="cart-item-name">${lp.cardName}</span>
                  <button type="button" class="cart-item-remove" data-remove="${key}" data-cursor-mode="cursor-warning" data-cursor-text="${d.remove_cursor}" aria-label="Usuń">✕</button>
                </div>
                <div class="cart-item-variant">${d.cart_size_lbl}: <strong>${item.size}</strong> · ${prod.sku}</div>
                <div class="cart-item-bottom">
                  <div class="mini-qty">
                    <button type="button" class="snappy" data-delta="${key}" data-val="-1">−</button>
                    <span>${item.qty}</span>
                    <button type="button" class="snappy" data-delta="${key}" data-val="1">+</button>
                  </div>
                  <span class="cart-item-price">${fmt(item.qty * prod.pricePln)}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div>
        <form class="promo-row" id="drawer-promo-form">
          <input type="text" id="drawer-promo-input" value="${state.promo}" placeholder="${d.promo_placeholder}">
          <button type="submit" class="snappy">${d.promo_btn}</button>
        </form>
        <div class="promo-feedback" id="drawer-promo-msg">${m.promoObj ? d.promo_ok(m.promoObj.label) : ''}</div>
      </div>
    `;

    footEl.innerHTML = `
      <div class="summary-rows">
        <div class="summary-row"><span>${d.sum_products}</span><span>${fmt(m.subPln)}</span></div>
        ${m.discPln > 0 ? `<div class="summary-row"><span>${d.sum_discount} (${state.promo})</span><span style="color:var(--yellow);">−${fmt(m.discPln)}</span></div>` : ''}
        <div class="summary-row"><span>${d.sum_shipping}</span><span>${m.free ? freeShipText : fmt(m.shipPln)}</span></div>
        <div class="summary-row total"><span>${d.sum_total}</span><span>${fmt(m.grandPln)}</span></div>
      </div>
      <button type="button" class="btn-yellow snappy" id="go-to-checkout-btn" style="width:100%;">${d.btn_go_checkout}</button>
    `;

    document.getElementById('drawer-promo-form').addEventListener('submit', e => {
      e.preventDefault();
      const code = document.getElementById('drawer-promo-input').value.trim().toUpperCase();
      if (PROMO_CODES[code]) {
        state.promo = code;
        save();
        renderOrderDrawer();
      } else {
        document.getElementById('drawer-promo-msg').textContent = d.promo_err;
      }
    });

    document.getElementById('go-to-checkout-btn').addEventListener('click', () => {
      state.orderStep = 'checkout';
      renderOrderDrawer();
    });
    return;
  }

  if (state.orderStep === 'checkout') {
    subEl.textContent = d.order_sub_checkout;
    if (state.cart.length === 0) {
      state.orderStep = 'cart';
      renderOrderDrawer();
      return;
    }

    bodyEl.innerHTML = `
      <form id="order-checkout-form" style="display:flex;flex-direction:column;gap:22px;">
        <div class="order-group">
          <div class="order-group-title">${d.grp_customer}</div>
          <div class="form-grid-2">
            <div class="form-field full">
              <label for="f-name">${d.lbl_name}</label>
              <input id="f-name" required value="${state.form.name}" placeholder="${d.ph_name}">
            </div>
            <div class="form-field">
              <label for="f-email">${d.lbl_email}</label>
              <input id="f-email" type="email" required value="${state.form.email}" placeholder="${d.ph_email}">
            </div>
            <div class="form-field">
              <label for="f-phone">${d.lbl_phone}</label>
              <input id="f-phone" required value="${state.form.phone}" placeholder="${d.ph_phone}">
            </div>
          </div>
        </div>

        <div class="order-group">
          <div class="order-group-title">${d.grp_delivery}</div>
          <div class="choice-stack">
            ${d.deliveries.map(opt => {
              const cost = m.afterDisc >= FREE_SHIPPING_PLN || opt.costPln === 0 ? freeShipText : fmt(opt.costPln);
              return `
                <button type="button" class="choice-card snappy${state.delivery === opt.id ? ' selected' : ''}" data-set-del="${opt.id}">
                  <div class="choice-left">
                    <span class="choice-radio"></span>
                    <div>
                      <div class="choice-title">${opt.title}</div>
                      <div class="choice-sub">${opt.sub}</div>
                    </div>
                  </div>
                  <span class="choice-price">${cost}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${state.delivery === 'inpost'
            ? `<div class="form-field"><label for="f-dest">${d.lbl_locker}</label><input id="f-dest" required value="${state.form.locker}" placeholder="${d.ph_locker}"></div>`
            : `<div class="form-field"><label for="f-dest">${d.lbl_address}</label><input id="f-dest" required value="${state.form.address}" placeholder="${d.ph_address}"></div>`
          }
        </div>

        <div class="order-group">
          <div class="order-group-title">${d.grp_payment}</div>
          <div class="choice-stack">
            ${d.payments.map(pay => `
              <button type="button" class="choice-card snappy${state.payment === pay.id ? ' selected' : ''}" data-set-pay="${pay.id}">
                <div class="choice-left">
                  <span class="choice-radio"></span>
                  <div>
                    <div class="choice-title">${pay.title}</div>
                    <div class="choice-sub">${pay.sub}</div>
                  </div>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      </form>
    `;

    footEl.innerHTML = `
      <div class="summary-rows">
        <div class="summary-row"><span>${d.sum_products} (${m.count})</span><span>${fmt(m.subPln)}</span></div>
        ${m.discPln > 0 ? `<div class="summary-row"><span>${d.sum_discount} (${state.promo})</span><span style="color:var(--yellow);">−${fmt(m.discPln)}</span></div>` : ''}
        <div class="summary-row"><span>${d.sum_shipping}</span><span>${m.free ? freeShipText : fmt(m.shipPln)}</span></div>
        <div class="summary-row total"><span>${d.sum_total}</span><span>${fmt(m.grandPln)}</span></div>
      </div>
      <button type="submit" form="order-checkout-form" class="btn-yellow snappy" style="width:100%;">${d.btn_place_order(fmt(m.grandPln))}</button>
      <button type="button" id="back-to-cart-btn" class="snappy" style="font-size:0.8rem;color:var(--text-secondary);text-align:center;padding:4px;">${d.btn_back_cart}</button>
    `;

    const formEl = document.getElementById('order-checkout-form');
    const syncFormDraft = () => {
      state.form.name = document.getElementById('f-name')?.value || '';
      state.form.email = document.getElementById('f-email')?.value || '';
      state.form.phone = document.getElementById('f-phone')?.value || '';
      const dest = document.getElementById('f-dest')?.value;
      if (dest !== undefined) {
        if (state.delivery === 'inpost') state.form.locker = dest;
        else state.form.address = dest;
      }
    };

    bodyEl.querySelectorAll('[data-set-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        syncFormDraft();
        state.delivery = btn.dataset.setDel;
        renderOrderDrawer();
      });
    });

    bodyEl.querySelectorAll('[data-set-pay]').forEach(btn => {
      btn.addEventListener('click', () => {
        syncFormDraft();
        state.payment = btn.dataset.setPay;
        renderOrderDrawer();
      });
    });

    document.getElementById('back-to-cart-btn').addEventListener('click', () => {
      syncFormDraft();
      state.orderStep = 'cart';
      renderOrderDrawer();
    });

    formEl.addEventListener('submit', async e => {
      e.preventDefault();
      syncFormDraft();
      const submitBtn = footEl.querySelector('button[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.style.opacity = '0.6'; }
      const payObj = d.payments.find(p => p.id === state.payment) || d.payments[0];
      const destination = state.delivery === 'inpost' ? state.form.locker : state.form.address;

      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer: { name: state.form.name, email: state.form.email, phone: state.form.phone },
            delivery: { method: state.delivery, destination },
            paymentMethod: state.payment,
            promoCode: state.promo || null,
            items: state.cart
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(data.error || 'BŁĄD SKŁADANIA ZAMÓWIENIA');
          if (submitBtn) { submitBtn.disabled = false; submitBtn.style.opacity = '1'; }
          return;
        }

        state.cart = [];
        save();

        if (data.paymentUrl) {
          window.location.href = data.paymentUrl;
          return;
        }

        state.lastOrder = {
          id: data.orderId,
          name: state.form.name,
          email: state.form.email,
          delivery: m.delObj.title,
          payment: payObj.title,
          total: fmt(data.totalPln || m.grandPln)
        };
        state.orderStep = 'done';
        renderOrderDrawer();
      } catch {
        showToast('BŁĄD POŁĄCZENIA Z SERWEREM');
        if (submitBtn) { submitBtn.disabled = false; submitBtn.style.opacity = '1'; }
      }
    });
    return;
  }

  subEl.textContent = d.order_sub_done;
  const o = state.lastOrder;
  bodyEl.innerHTML = `
    <div class="order-success-card">
      <div style="font-family:var(--font-tech);font-size:0.72rem;color:var(--yellow);letter-spacing:2px;">${d.done_kicker}</div>
      <div style="font-family:var(--font-display);font-size:1.35rem;color:#fff;">#${o.id}</div>
      <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.6;">${d.done_thanks}</p>
      <div class="summary-rows" style="margin-top:8px;padding-top:12px;border-top:1px solid var(--border);">
        <div class="summary-row"><span>${d.done_recipient}</span><span style="color:#fff;">${o.name} (${o.email})</span></div>
        <div class="summary-row"><span>${d.done_delivery}</span><span style="color:#fff;">${o.delivery}</span></div>
        <div class="summary-row"><span>${d.done_payment}</span><span style="color:#fff;">${o.payment}</span></div>
        <div class="summary-row total"><span>${d.done_total}</span><span>${o.total}</span></div>
      </div>
    </div>
  `;
  footEl.innerHTML = `<button type="button" class="btn-yellow snappy" data-close style="width:100%;">${d.done_close}</button>`;
}

// ── Overlays ──────────────────────────────────────────────────────────────
const backdrop = document.getElementById('backdrop');

function closeOverlays(hideBackdrop = true) {
  document.getElementById('product-modal').classList.remove('open');
  document.getElementById('order-drawer').classList.remove('open');
  document.getElementById('info-modal').classList.remove('open');
  if (hideBackdrop) {
    backdrop.classList.remove('open');
    document.body.classList.remove('modal-open');
  }
}

function openOrderDrawer(step = 'cart') {
  closeOverlays(false);
  state.orderStep = step;
  renderOrderDrawer();
  backdrop.classList.add('open');
  document.body.classList.add('modal-open');
  document.getElementById('order-drawer').classList.add('open');
}

function openInfo(key) {
  const info = t().info[key];
  if (!info) return;
  closeOverlays(false);
  document.getElementById('info-modal-title').textContent = info.title;
  document.getElementById('info-modal-body').innerHTML = info.html;
  backdrop.classList.add('open');
  document.body.classList.add('modal-open');
  document.getElementById('info-modal').classList.add('open');
}

// ── Apply Language & Currency ─────────────────────────────────────────────
function applyAll() {
  const d = t();
  document.documentElement.lang = state.lang;
  document.title = d.page_title;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (d[k] && typeof d[k] === 'string') {
      el.textContent = d[k];
      if (el.classList.contains('matrix-text')) el.dataset.value = d[k];
    }
  });

  const freePerk = document.getElementById('free-ship-perk');
  if (freePerk) freePerk.textContent = d.perk_free(fmt(FREE_SHIPPING_PLN));

  const hero3d = document.getElementById('hero-3d-canvas');
  if (hero3d) hero3d.dataset.cursorText = d.hero_cursor_3d;

  document.querySelectorAll('[data-close][data-cursor-mode="cursor-warning"]').forEach(el => {
    el.dataset.cursorText = d.close_cursor;
  });

  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === state.lang));
  document.querySelectorAll('[data-currency]').forEach(b => b.classList.toggle('active', b.dataset.currency === state.currency));

  renderProductsGrid();
  syncHudCart();

  if (document.getElementById('product-modal').classList.contains('open')) renderProductModal();
  if (document.getElementById('order-drawer').classList.contains('open')) renderOrderDrawer();
}

// ── Matrix Hover Scramble (foggy.dj) ──────────────────────────────────────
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
        if (iter >= orig.length) {
          clearInterval(el._iv);
          el.textContent = orig;
        }
        iter += 0.6;
      }, 28);
    });
  });
}

// ── Custom Context Menu (foggy.dj) ────────────────────────────────────────
function initContextMenu() {
  const menu = document.getElementById('custom-context-menu');
  if (!menu) return;

  document.addEventListener('contextmenu', e => {
    if (e.target.closest('input, textarea')) return;
    e.preventDefault();
    menu.classList.add('show');
    let x = e.clientX;
    let y = e.clientY;
    if (x + menu.offsetWidth > window.innerWidth) x = window.innerWidth - menu.offsetWidth - 10;
    if (y + menu.offsetHeight > window.innerHeight) y = window.innerHeight - menu.offsetHeight - 10;
    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
  });

  document.addEventListener('click', e => {
    if (e.button !== 2) menu.classList.remove('show');
  });
}

// ── Variable Custom Cursor System (exact foggy.dj DNA) ────────────────────
function initCustomCursor() {
  if (!window.matchMedia('(pointer: fine)').matches || window.innerWidth <= 768) return;
  const cursor = document.getElementById('custom-cursor');
  const labelEl = document.getElementById('cursor-label');
  if (!cursor || !labelEl) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;
  let mode = 'cursor-default';
  let snappedEl = null;
  let hidden = false;
  let clicking = false;

  function setCursorState(nextMode, nextLabel = '', snapTarget = null) {
    mode = nextMode;
    snappedEl = snapTarget;
    labelEl.textContent = nextLabel;
    cursor.className = `custom-cursor ${mode}${hidden ? ' cursor-hidden' : ''}${clicking ? ' cursor-clicking' : ''}`;
  }

  function animate() {
    if (mode === 'cursor-snappy' && snappedEl && document.body.contains(snappedEl)) {
      const rect = snappedEl.getBoundingClientRect();
      const tx = rect.left + rect.width / 2;
      const ty = rect.top + rect.height / 2;
      cursorX += (tx - cursorX) * 0.38;
      cursorY += (ty - cursorY) * 0.38;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      cursor.style.width = `${rect.width + 12}px`;
      cursor.style.height = `${rect.height + 12}px`;
    } else {
      if (mode === 'cursor-snappy') setCursorState('cursor-default', '', null);
      cursorX += (mouseX - cursorX) * 0.22;
      cursorY += (mouseY - cursorY) * 0.22;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      if (mode === 'cursor-scan') {
        cursor.style.width = '46px';
        cursor.style.height = '46px';
      } else if (mode === 'cursor-warning') {
        cursor.style.width = '28px';
        cursor.style.height = '28px';
      } else {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
      }
    }
    requestAnimationFrame(animate);
  }
  animate();

  function evaluateTarget(target) {
    if (!target || target.nodeType !== 1) return;

    if (target.closest('input, textarea, select')) {
      hidden = true;
      setCursorState('cursor-default', '', null);
      return;
    }
    hidden = false;

    const warnTarget = target.closest('[data-cursor-mode="cursor-warning"]');
    if (warnTarget) {
      setCursorState('cursor-warning', warnTarget.dataset.cursorText || '[ WARNING ]', null);
      return;
    }

    // Buttons & links inside cards/hero should snap cleanly first
    const snapTarget = target.closest('.snappy, a, button');
    if (snapTarget) {
      setCursorState('cursor-snappy', '', snapTarget);
      return;
    }

    const scanTarget = target.closest('[data-cursor-mode="cursor-scan"]');
    if (scanTarget) {
      setCursorState('cursor-scan', scanTarget.dataset.cursorText || '[ INSPECT ]', null);
      return;
    }

    const section = target.closest('section, header, footer, [data-cursor]');
    const secMode = section && section.dataset.cursor ? section.dataset.cursor : 'cursor-default';
    setCursorState(secMode, '', null);
  }

  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    evaluateTarget(e.target);
  });

  document.addEventListener('mousedown', () => {
    clicking = true;
    cursor.classList.add('cursor-clicking');
  });
  document.addEventListener('mouseup', () => {
    clicking = false;
    cursor.classList.remove('cursor-clicking');
  });
  document.documentElement.addEventListener('mouseleave', () => {
    hidden = true;
    cursor.classList.add('cursor-hidden');
  });
  document.documentElement.addEventListener('mouseenter', () => {
    hidden = false;
    cursor.classList.remove('cursor-hidden');
  });
}

// ── Boot & Event Listeners ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initMatrix();
  initContextMenu();
  initCustomCursor();
  applyAll();
  initHeroTee3D();

  // Language & Currency switches (zero-jump)
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      save();
      applyAll();
    });
  });

  document.querySelectorAll('[data-currency]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.currency = btn.dataset.currency;
      save();
      applyAll();
    });
  });

  // Delegated Product Box interactions (size select, Buy Now, + Bag, Open Quick-View)
  const productsGrid = document.getElementById('products-grid');
  productsGrid.addEventListener('click', e => {
    const sizeBtn = e.target.closest('[data-card-size]');
    if (sizeBtn) {
      const [pid, sz] = sizeBtn.dataset.cardSize.split('::');
      state.cardSizes[pid] = sz;
      renderProductsGrid();
      return;
    }

    const buyBtn = e.target.closest('[data-card-buy]');
    if (buyBtn) {
      const prod = findProductById(buyBtn.dataset.cardBuy);
      const sz = state.cardSizes[prod.id] || prod.defaultSize;
      addItem(prod.sku, sz, 1, 'checkout');
      return;
    }

    const addBtn = e.target.closest('[data-card-add]');
    if (addBtn) {
      const prod = findProductById(addBtn.dataset.cardAdd);
      const sz = state.cardSizes[prod.id] || prod.defaultSize;
      addItem(prod.sku, sz, 1, 'cart');
      return;
    }

    const openBtn = e.target.closest('[data-open-product]');
    if (openBtn) {
      openProductModal(openBtn.dataset.openProduct);
    }
  });

  productsGrid.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const openEl = e.target.closest('[data-open-product]');
    if (!openEl) return;
    e.preventDefault();
    openProductModal(openEl.dataset.openProduct);
  });

  // Product modal interactions
  document.getElementById('pm-content').addEventListener('click', e => {
    const viewBtn = e.target.closest('[data-pm-view]');
    if (viewBtn) {
      state.modalViewIdx = Number(viewBtn.dataset.pmView);
      renderProductModal();
      return;
    }
    const sizeBtn = e.target.closest('[data-pm-size]');
    if (sizeBtn) {
      state.modalSize = sizeBtn.dataset.pmSize;
      if (state.activeProductId) state.cardSizes[state.activeProductId] = state.modalSize;
      renderProductModal();
      renderProductsGrid();
      return;
    }
    if (e.target.closest('#pm-qty-minus')) {
      state.modalQty = Math.max(1, state.modalQty - 1);
      document.getElementById('pm-qty-val').textContent = state.modalQty;
      return;
    }
    if (e.target.closest('#pm-qty-plus')) {
      state.modalQty = Math.min(10, state.modalQty + 1);
      document.getElementById('pm-qty-val').textContent = state.modalQty;
      return;
    }
    if (e.target.closest('#pm-add-btn')) {
      const prod = findProductById(state.activeProductId);
      addItem(prod.sku, state.modalSize, state.modalQty, 'cart');
      return;
    }
    if (e.target.closest('#pm-buy-btn')) {
      const prod = findProductById(state.activeProductId);
      addItem(prod.sku, state.modalSize, state.modalQty, 'checkout');
    }
  });

  document.getElementById('open-order-btn').addEventListener('click', () => {
    openOrderDrawer('cart');
  });

  document.getElementById('order-steps').addEventListener('click', e => {
    const tab = e.target.closest('[data-order-step]');
    if (!tab) return;
    if (tab.dataset.orderStep === 'checkout' && state.cart.length === 0) return;
    state.orderStep = tab.dataset.orderStep;
    renderOrderDrawer();
  });

  document.getElementById('order-body').addEventListener('click', e => {
    const rem = e.target.closest('[data-remove]');
    if (rem) {
      const [sku, size] = rem.dataset.remove.split('::');
      state.cart = state.cart.filter(i => !(i.sku === sku && i.size === size));
      save();
      renderOrderDrawer();
      return;
    }
    const dBtn = e.target.closest('[data-delta]');
    if (dBtn) {
      const [sku, size] = dBtn.dataset.delta.split('::');
      const item = state.cart.find(i => i.sku === sku && i.size === size);
      if (!item) return;
      item.qty += Number(dBtn.dataset.val);
      if (item.qty <= 0) state.cart = state.cart.filter(i => !(i.sku === sku && i.size === size));
      else item.qty = Math.min(10, item.qty);
      save();
      renderOrderDrawer();
    }
  });

  document.addEventListener('click', e => {
    if (e.target.closest('[data-close]') || e.target === backdrop) {
      closeOverlays(true);
      return;
    }
    const infoBtn = e.target.closest('[data-open-info]');
    if (infoBtn) openInfo(infoBtn.dataset.openInfo);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeOverlays(true);
      return;
    }
    if (document.getElementById('product-modal').classList.contains('open') && state.activeProductId) {
      const prod = findProductById(state.activeProductId);
      const total = pLocale(prod).views.length;
      if (e.key === 'ArrowRight') {
        state.modalViewIdx = (state.modalViewIdx + 1) % total;
        renderProductModal();
      } else if (e.key === 'ArrowLeft') {
        state.modalViewIdx = (state.modalViewIdx + total - 1) % total;
        renderProductModal();
      }
    }
  });
});
