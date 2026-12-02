/* ==========================================================================
   FoGGy // STORE — Liquid STORE Outline + Oversized 3D Tee + Clean Storefront
   Products: HAT (FG-HAT), BLUZA (FG-HOD), KOSZULKA (FG-TEE)
   ========================================================================== */

import { initHeroTee3D } from './tee3d.js?v=24';

let EUR_RATE = 4.25;
let FREE_SHIPPING_PLN = 350;
let PROMO_CODES = {
  BALCONY10: { percent: 10, label: 'BALCONY10 (-10%)' },
  FOGGYVIP: { percent: 15, label: 'FOGGYVIP (-15%)' }
};

let teeSnapshotCache = null;

const FOGGY_ICON_SVG = `<svg viewBox="0 0 546 381" aria-hidden="true"><path d="M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z"/></svg>`;

let PRODUCTS = [
  {
    id: 'hat',
    index: '01',
    sku: 'FG-HAT',
    pricePln: 119,
    sizes: ['ONE SIZE'],
    defaultSize: 'ONE SIZE',
    image: null,
    pl: {
      cardName: 'FOGGY HAT',
      shortName: 'HAT',
      cursorLabel: '[ ZOBACZ // HAT ]',
      desc: 'Czarna czapka 6-panel z grubo tkanej bawełny szczotkowanej 320 GSM. Minimalistyczny haft 3D z symbolem FoGGy w kolorze #FEED01 oraz metalowa klamra z regulacją obwodu.',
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
      desc: 'Black 6-panel cap crafted from heavy brushed cotton twill (320 GSM). Minimalist 3D FoGGy emblem embroidery in #FEED01 and matte metal clasp adjustment.',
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
    pricePln: 329,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    image: null,
    pl: {
      cardName: 'FOGGY HOODIE',
      shortName: 'BLUZA',
      cursorLabel: '[ ZOBACZ // BLUZA ]',
      desc: 'Ciężka bluza boxy z kapturem uszyta w Polsce z 100% bawełny pętelkowej 480 GSM. Obniżona linia ramion, podwójny kaptur i trwały sitodruk HD #FEED01.',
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
    pricePln: 179,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    image: null, // Populated live with real 3D studio snapshot
    pl: {
      cardName: 'FOGGY TEE',
      shortName: 'KOSZULKA',
      cursorLabel: '[ ZOBACZ // KOSZULKA ]',
      desc: 'Ciężki męski T-shirt o kroju boxy oversized z 100% bawełny czesanej 280 GSM. Gruby ściągacz pod szyją 2.8 cm, obniżona linia ramion i centralny sitodruk HD #FEED01.',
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
      desc: 'Heavyweight men’s boxy oversized T-shirt crafted in Poland from 100% 280 GSM combed cotton. Structured 2.8 cm ribbed collar, dropped shoulders, and HD #FEED01 print.',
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
    hero_scroll: 'KOLEKCJA',
    hero_cursor_3d: '[ OBRÓĆ ]',
    sec_title: 'KOLEKCJA',
    perk_1: 'WYSYŁKA 24H',
    perk_free: (amt) => `DARMOWA DOSTAWA OD ${amt}`,
    in_stock: 'DOSTĘPNY',
    tax_note: 'Zawiera VAT · Wysyłka 24h',
    size_label: 'ROZMIAR',
    size_guide_btn: 'TABELA ROZMIARÓW',
    card_buy_now: 'KUP TERAZ',
    btn_add_cart: 'DODAJ DO KOSZYKA',
    btn_buy_now: 'KUP TERAZ',
    close_cursor: '[ ZAMKNIJ ]',
    remove_cursor: '[ USUŃ ]',
    pol_privacy: 'POLITYKA PRYWATNOŚCI',
    pol_terms: 'REGULAMIN',
    order_title: 'KOSZYK',
    order_title_checkout: 'ZAMÓWIENIE',
    order_sub_cart: 'Sprawdź wybrane produkty przed przejściem dalej',
    order_sub_checkout: 'Wypełnij dane dostawy i wybierz płatność',
    order_sub_done: 'Dziękujemy za złożenie zamówienia',
    step_1: 'KOSZYK',
    step_2: 'DOSTAWA I PŁATNOŚĆ',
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
    sum_free: 'Gratis',
    sum_free_eur: 'Free',
    sum_total: 'Do zapłaty',
    btn_go_checkout: 'PRZEJDŹ DO ZAMÓWIENIA',
    btn_back_cart: '← Wróć do koszyka',
    grp_customer: 'DANE ODBIORCY',
    lbl_name: 'Imię i nazwisko',
    ph_name: 'Jan Kowalski',
    lbl_email: 'Adres e-mail',
    ph_email: 'jan.kowalski@email.com',
    lbl_phone: 'Numer telefonu',
    ph_phone: '+48 500 000 000',
    grp_delivery: 'SPOSÓB DOSTAWY',
    deliveries: [
      { id: 'inpost', title: 'InPost Paczkomat 24/7', sub: 'Dostawa w 24h do wybranego automatu', costPln: 15 },
      { id: 'dpd', title: 'Kurier DPD', sub: 'Dostawa pod wskazany adres (PL / UE)', costPln: 19 }
    ],
    lbl_locker: 'Kod Paczkomatu',
    ph_locker: 'np. WAW224M',
    lbl_address: 'Ulica, numer, kod pocztowy i miasto',
    ph_address: 'ul. Mokotowska 12/4, 00-561 Warszawa',
    grp_payment: 'PŁATNOŚĆ · PRZELEWY24',
    payments: [
      { id: 'blik', title: 'BLIK', sub: 'Natychmiastowe potwierdzenie kodem 6-cyfrowym' },
      { id: 'card', title: 'Apple Pay / Karta', sub: 'Visa, Mastercard, Apple Pay, Google Pay' },
      { id: 'p24', title: 'Szybki przelew', sub: 'Bezpieczny przelew online z Twojego banku' }
    ],
    btn_place_order: (tot) => `ZAPŁAĆ — ${tot}`,
    done_kicker: 'POTWIERDZENIE ZAMÓWIENIA',
    done_thanks: 'Zamówienie zostało przyjęte. Potwierdzenie oraz numer śledzenia wyślemy na Twój adres e-mail.',
    done_recipient: 'Odbiorca',
    done_delivery: 'Dostawa',
    done_payment: 'Płatność',
    done_total: 'Kwota',
    done_close: 'WRÓĆ DO SKLEPU',
    toast_added: (name, size) => `DODANO · ${name} (${size})`,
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
      privacy: {
        title: 'POLITYKA PRYWATNOŚCI',
        html: `
          <h4>1. ADMINISTRATOR DANYCH</h4>
          <p>Administratorem danych osobowych przetwarzanych w sklepie internetowym FoGGy Store jest marka FoGGy. Kontakt w sprawach RODO: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a>.</p>
          <h4>2. CEL I ZAKRES PRZETWARZANIA</h4>
          <p>Dane osobowe (imię i nazwisko, e-mail, numer telefonu, adres dostawy lub kod Paczkomatu) przetwarzane są wyłącznie w celu realizacji zamówienia, obsługi płatności online (Przelewy24), nadania przesyłki (Furgonetka / InPost / DPD) oraz rozpatrywania zwrotów i reklamacji.</p>
          <h4>3. PLIKI COOKIES I LOCALSTORAGE</h4>
          <p>Strona wykorzystuje pamięć przeglądarki (localStorage) do zapamiętania zawartości koszyka, wybranego języka (PL/EN) oraz waluty (PLN/EUR). Nie prowadzimy inwazyjnego profilowania reklamowego.</p>
          <h4>4. PRAWA UŻYTKOWNIKA</h4>
          <p>Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania. W tym celu napisz na adres <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a>.</p>
        `
      },
      terms: {
        title: 'REGULAMIN SKLEPU',
        html: `
          <h4>1. POSTANOWIENIA OGÓLNE</h4>
          <p>Niniejszy regulamin określa zasady korzystania z oficjalnego sklepu internetowego FoGGy Store. Wszystkie podane ceny są cenami brutto (zawierają podatek VAT).</p>
          <h4>2. ZAMÓWIENIA I PŁATNOŚCI</h4>
          <p>Płatności realizowane są za pośrednictwem bezpiecznej bramki Przelewy24 (BLIK, Apple Pay, Google Pay, karty płatnicze, szybki przelew). Zamówienia złożone do 14:00 w dni robocze wysyłamy w ciągu 24 godzin z Warszawy.</p>
          <h4>3. DOSTAWA</h4>
          <p>Dostępne metody dostawy: InPost Paczkomat 24/7 (15 PLN) oraz Kurier DPD (19 PLN). Dla zamówień od 350 PLN dostawa jest darmowa.</p>
          <h4>4. ZWROTY I REKLAMACJE</h4>
          <p>Konsument ma prawo odstąpić od umowy i zwrócić lub wymienić produkt w ciągu 14 dni kalendarzowych od otrzymania przesyłki bez podawania przyczyny. Zgłoszenia przyjmujemy pod adresem <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a>.</p>
        `
      }
    }
  },

  en: {
    page_title: 'FoGGy // STORE',
    nav_cart: 'BAG',
    hero_scroll: 'COLLECTION',
    hero_cursor_3d: '[ DRAG ]',
    sec_title: 'COLLECTION',
    perk_1: '24H DISPATCH',
    perk_free: (amt) => `FREE SHIPPING OVER ${amt}`,
    in_stock: 'IN STOCK',
    tax_note: 'VAT included · Ships within 24h',
    size_label: 'SIZE',
    size_guide_btn: 'SIZE GUIDE',
    card_buy_now: 'BUY NOW',
    btn_add_cart: 'ADD TO BAG',
    btn_buy_now: 'BUY NOW',
    close_cursor: '[ CLOSE ]',
    remove_cursor: '[ REMOVE ]',
    pol_privacy: 'PRIVACY POLICY',
    pol_terms: 'TERMS & CONDITIONS',
    order_title: 'BAG',
    order_title_checkout: 'ORDER',
    order_sub_cart: 'Review your selected pieces before checkout',
    order_sub_checkout: 'Enter delivery details and select payment',
    order_sub_done: 'Thank you for your order',
    step_1: 'BAG',
    step_2: 'DELIVERY & PAY',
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
    sum_free: 'Free',
    sum_free_eur: 'Free',
    sum_total: 'Total',
    btn_go_checkout: 'CONTINUE TO CHECKOUT',
    btn_back_cart: '← Back to bag',
    grp_customer: 'RECIPIENT DETAILS',
    lbl_name: 'Full name',
    ph_name: 'John Smith',
    lbl_email: 'Email address',
    ph_email: 'john@email.com',
    lbl_phone: 'Phone number',
    ph_phone: '+48 500 000 000',
    grp_delivery: 'DELIVERY METHOD',
    deliveries: [
      { id: 'inpost', title: 'InPost Locker 24/7', sub: '24h delivery to your chosen parcel locker', costPln: 15 },
      { id: 'dpd', title: 'DPD Courier', sub: 'Tracked delivery across Poland & EU', costPln: 19 }
    ],
    lbl_locker: 'Parcel Locker Code',
    ph_locker: 'e.g. WAW224M',
    lbl_address: 'Street, postal code & city',
    ph_address: 'Mokotowska 12/4, 00-561 Warsaw',
    grp_payment: 'PAYMENT · PRZELEWY24',
    payments: [
      { id: 'blik', title: 'BLIK', sub: 'Instant 6-digit mobile code confirmation' },
      { id: 'card', title: 'Apple Pay / Card', sub: 'Visa, Mastercard, Apple Pay, Google Pay' },
      { id: 'p24', title: 'Instant Transfer', sub: 'Secure online bank transfer' }
    ],
    btn_place_order: (tot) => `PAY — ${tot}`,
    done_kicker: 'ORDER CONFIRMATION',
    done_thanks: 'Your order has been received. Confirmation and tracking details will be sent to your email.',
    done_recipient: 'Recipient',
    done_delivery: 'Delivery',
    done_payment: 'Payment',
    done_total: 'Total',
    done_close: 'RETURN TO STORE',
    toast_added: (name, size) => `ADDED · ${name} (${size})`,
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
      privacy: {
        title: 'PRIVACY POLICY',
        html: `
          <h4>1. DATA CONTROLLER</h4>
          <p>Personal data collected in the FoGGy Store is controlled by FoGGy. Privacy inquiries: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a>.</p>
          <h4>2. PURPOSE OF PROCESSING</h4>
          <p>Your details (name, email, phone, shipping address or parcel locker code) are processed strictly to fulfill orders, process secure payments via Przelewy24, dispatch shipments via InPost/DPD, and handle returns or claims.</p>
          <h4>3. STORAGE & COOKIES</h4>
          <p>The store uses browser localStorage to persist your shopping bag, language (PL/EN), and currency (PLN/EUR) preferences.</p>
          <h4>4. YOUR RIGHTS</h4>
          <p>Under GDPR you may request access, correction, or deletion of your data at any time by contacting <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a>.</p>
        `
      },
      terms: {
        title: 'TERMS & CONDITIONS',
        html: `
          <h4>1. GENERAL</h4>
          <p>These terms govern purchases made in the official FoGGy Store. All prices include VAT.</p>
          <h4>2. PAYMENTS & DISPATCH</h4>
          <p>Payments are processed via Przelewy24 (BLIK, Apple Pay, Google Pay, Visa/Mastercard, bank transfer). Orders placed before 14:00 CET on business days dispatch within 24 hours from Warsaw.</p>
          <h4>3. SHIPPING</h4>
          <p>InPost Parcel Locker (15 PLN) and DPD Courier (19 PLN). Orders over 350 PLN / 82 EUR qualify for free shipping.</p>
          <h4>4. RETURNS & CLAIMS</h4>
          <p>You may return or exchange unworn items within 14 calendar days of delivery by emailing <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a> with your order ID.</p>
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

function getProductSlides(prod) {
  const lp = pLocale(prod);
  if (Array.isArray(prod.images) && prod.images.length > 0) {
    return prod.images.map((src, idx) => ({
      src,
      isCustom: true,
      label: (lp.views && lp.views[idx]?.label) || `${idx + 1}`
    }));
  }
  const views = (lp.views && lp.views.length > 0)
    ? lp.views
    : (state.lang === 'en'
      ? [{ label: 'FRONT' }, { label: 'BACK' }, { label: 'DETAIL' }]
      : [{ label: 'PRZÓD' }, { label: 'TYŁ' }, { label: 'DETAL' }]);
  return views.map((v, idx) => ({
    src: prod.image || null,
    isCustom: false,
    slideIdx: idx,
    label: v.label
  }));
}

function getProductCoverImage(prod) {
  if (Array.isArray(prod.images) && prod.images.length > 0) return prod.images[0];
  return prod.image || null;
}

function renderProductVisual(prod, slideIdx = 0) {
  const lp = pLocale(prod);
  const slides = getProductSlides(prod);
  const slide = slides[slideIdx] || slides[0];
  if (slide?.src) {
    const cls = slide.isCustom
      ? 'product-photo-img'
      : `product-render-img${slideIdx === 2 ? ' is-detail' : slideIdx === 1 ? ' is-alt' : ''}`;
    return `<img class="${cls}" src="${slide.src}" alt="${lp.cardName} — ${slide.label}" draggable="false">`;
  }
  return `
    <div class="studio-placeholder${slideIdx === 2 ? ' is-detail' : ''}">
      ${FOGGY_ICON_SVG}
      <div class="studio-placeholder-title">${lp.shortName}</div>
      ${slideIdx > 0 ? `<div class="studio-placeholder-sub">${slide.label}</div>` : ''}
    </div>
  `;
}

function applyLiveStoreConfig(cfg) {
  if (!cfg || typeof cfg !== 'object') return;
  if (cfg.settings) {
    if (typeof cfg.settings.freeShippingPln === 'number') FREE_SHIPPING_PLN = cfg.settings.freeShippingPln;
    if (typeof cfg.settings.eurRate === 'number' && cfg.settings.eurRate > 0) EUR_RATE = cfg.settings.eurRate;
  }
  if (Array.isArray(cfg.promos)) {
    const nextPromos = {};
    for (const p of cfg.promos) {
      if (p?.code && p?.percent) {
        nextPromos[p.code] = { percent: Number(p.percent), label: p.label || `${p.code} (-${p.percent}%)` };
      }
    }
    PROMO_CODES = nextPromos;
  }
  if (Array.isArray(cfg.products) && cfg.products.length > 0) {
    const defaultsBySku = new Map(PRODUCTS.map(p => [p.sku, p]));
    PRODUCTS = cfg.products.map((p, idx) => {
      const prev = defaultsBySku.get(p.sku);
      const plName = p.pl?.cardName || prev?.pl?.cardName || p.sku;
      const enName = p.en?.cardName || prev?.en?.cardName || plName;
      return {
        id: p.id || `prod-${idx + 1}`,
        index: String(idx + 1).padStart(2, '0'),
        sku: p.sku,
        pricePln: Number(p.pricePln) || prev?.pricePln || 100,
        sizes: Array.isArray(p.sizes) && p.sizes.length ? p.sizes : ['ONE SIZE'],
        defaultSize: p.defaultSize || (p.sizes?.[0] || 'ONE SIZE'),
        inStock: p.inStock !== false,
        images: Array.isArray(p.images) ? p.images : [],
        image: (p.sku === 'FG-TEE' && teeSnapshotCache) ? teeSnapshotCache : (prev?.image || null),
        pl: {
          cardName: plName,
          shortName: p.pl?.shortName || plName,
          cursorLabel: `[ ZOBACZ // ${plName} ]`,
          desc: p.pl?.desc ?? prev?.pl?.desc ?? '',
          specs: Array.isArray(p.pl?.specs) ? p.pl.specs : (prev?.pl?.specs || []),
          views: prev?.pl?.views || [{ label: 'PRZÓD' }, { label: 'TYŁ' }, { label: 'DETAL' }]
        },
        en: {
          cardName: enName,
          shortName: p.en?.shortName || enName,
          cursorLabel: `[ VIEW // ${enName} ]`,
          desc: p.en?.desc ?? prev?.en?.desc ?? (p.pl?.desc || ''),
          specs: Array.isArray(p.en?.specs) && p.en.specs.length ? p.en.specs : (p.pl?.specs || []),
          views: prev?.en?.views || [{ label: 'FRONT' }, { label: 'BACK' }, { label: 'DETAIL' }]
        }
      };
    });
  }
  applyAll();
}

async function loadLiveStoreConfig() {
  try {
    const res = await fetch('/api/store/config', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    applyLiveStoreConfig(data);
  } catch {
    // Graceful fallback to built-in defaults (e.g. local static python preview)
  }
}

// ── Clean Uncluttered 3-Product Cards (all details live inside product modal) ─
function renderProductsGrid() {
  const d = t();
  const grid = document.getElementById('products-grid');
  grid.innerHTML = PRODUCTS.map(prod => {
    const lp = pLocale(prod);
    return `
      <article
        class="product-card"
        role="button"
        tabindex="0"
        data-open-product="${prod.id}"
        data-cursor-mode="cursor-scan"
        data-cursor-text="${lp.cursorLabel}"
        aria-label="${lp.cardName} — ${fmt(prod.pricePln)}"
      >
        <div class="product-frame${prod.images && prod.images.length ? ' has-photo' : ''}">
          <div class="frame-visual">${renderProductVisual(prod, 0)}</div>
        </div>

        <div class="product-body">
          <div class="product-head-row">
            <h3 class="product-name">${lp.cardName}</h3>
            <div class="product-price">${fmt(prod.pricePln)}</div>
          </div>
          <button type="button" class="card-btn-buy snappy" data-open-product="${prod.id}">${d.card_buy_now}</button>
        </div>
      </article>
    `;
  }).join('');
}

// ── Product Details Modal + Smooth L/R Sliding Carousel ────────────────────
function setModalScrollLock(locked) {
  document.documentElement.classList.toggle('modal-open', locked);
  document.body.classList.toggle('modal-open', locked);
}

function goToModalSlide(nextIdx, animate = true) {
  if (!state.activeProductId) return;
  const prod = findProductById(state.activeProductId);
  const slides = getProductSlides(prod);
  const total = Math.max(slides.length, 1);
  state.modalViewIdx = ((nextIdx % total) + total) % total;

  const track = document.getElementById('pm-slider-track');
  if (track) {
    track.style.transition = animate ? 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    track.style.transform = `translate3d(-${state.modalViewIdx * 100}%, 0, 0)`;
  }

  document.querySelectorAll('.pm-dot-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === state.modalViewIdx);
    btn.setAttribute('aria-current', i === state.modalViewIdx ? 'true' : 'false');
  });

  const slide = slides[state.modalViewIdx] || slides[0];
  const capLabel = document.getElementById('pm-cap-label');
  const capCount = document.getElementById('pm-cap-count');
  if (capLabel) capLabel.textContent = slide?.label || '';
  if (capCount) capCount.textContent = `${state.modalViewIdx + 1} / ${total}`;
}

function bindModalCarouselDrag() {
  const viewport = document.getElementById('pm-slider-viewport');
  const track = document.getElementById('pm-slider-track');
  if (!viewport || !track) return;

  let dragging = false;
  let startX = 0;
  let deltaX = 0;

  viewport.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    dragging = true;
    startX = e.clientX;
    deltaX = 0;
    track.style.transition = 'none';
    viewport.setPointerCapture(e.pointerId);
  });

  viewport.addEventListener('pointermove', e => {
    if (!dragging) return;
    deltaX = e.clientX - startX;
    const width = Math.max(viewport.clientWidth, 1);
    const pct = (deltaX / width) * 100;
    track.style.transform = `translate3d(${-state.modalViewIdx * 100 + pct}%, 0, 0)`;
  });

  const finishDrag = e => {
    if (!dragging) return;
    dragging = false;
    try { viewport.releasePointerCapture(e.pointerId); } catch {}
    if (deltaX < -42) goToModalSlide(state.modalViewIdx + 1, true);
    else if (deltaX > 42) goToModalSlide(state.modalViewIdx - 1, true);
    else goToModalSlide(state.modalViewIdx, true);
  };

  viewport.addEventListener('pointerup', finishDrag);
  viewport.addEventListener('pointercancel', finishDrag);
}

function openProductModal(productId) {
  const prod = findProductById(productId);
  state.activeProductId = prod.id;
  state.modalViewIdx = 0;
  state.modalSize = prod.defaultSize;
  state.modalQty = 1;
  renderProductModal();
  closeOverlays(false);
  backdrop.classList.add('open');
  setModalScrollLock(true);
  document.getElementById('product-modal').classList.add('open');
}

function renderProductModal() {
  if (!state.activeProductId) return;
  const prod = findProductById(state.activeProductId);
  const lp = pLocale(prod);
  const d = t();
  const slides = getProductSlides(prod);
  if (state.modalViewIdx >= slides.length) state.modalViewIdx = 0;
  const slide = slides[state.modalViewIdx] || slides[0];
  const isSingleSize = prod.sizes.length === 1;
  const isSoldOut = prod.inStock === false;
  const stockLabel = isSoldOut ? (state.lang === 'en' ? 'SOLD OUT' : 'WYPRZEDANY') : d.in_stock;

  document.getElementById('pm-content').innerHTML = `
    <div class="pm-gallery">
      <div class="pm-slider-viewport" id="pm-slider-viewport">
        <div class="pm-slider-track" id="pm-slider-track" style="transform: translate3d(-${state.modalViewIdx * 100}%, 0, 0);">
          ${slides.map((s, idx) => `
            <div class="pm-slide${s.isCustom ? ' is-photo' : ''}" data-slide-idx="${idx}">
              <div class="pm-slide-visual">${renderProductVisual(prod, idx)}</div>
            </div>
          `).join('')}
        </div>

        ${slides.length > 1 ? `
          <button type="button" class="pm-nav-arrow prev snappy" id="pm-prev" aria-label="Poprzednie zdjęcie">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button type="button" class="pm-nav-arrow next snappy" id="pm-next" aria-label="Następne zdjęcie">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
          </button>
        ` : ''}

        <div class="pm-slider-footer">
          <div class="pm-slider-meta">
            <span id="pm-cap-label">${slide?.label || ''}</span>
            <span id="pm-cap-count">${state.modalViewIdx + 1} / ${slides.length}</span>
          </div>
          ${slides.length > 1 ? `
            <div class="pm-dots" role="tablist" aria-label="Zdjęcia produktu">
              ${slides.map((s, idx) => `
                <button type="button" class="pm-dot-btn${idx === state.modalViewIdx ? ' active' : ''}" data-pm-view="${idx}" aria-label="${s.label}" aria-current="${idx === state.modalViewIdx ? 'true' : 'false'}"></button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    </div>

    <div class="pm-info">
      <div class="pm-meta-top">
        <span class="pm-stock${isSoldOut ? ' sold-out' : ''}"><span class="status-dot"></span>${stockLabel}</span>
        <span class="pm-sku-tag">${prod.sku}</span>
      </div>

      <div class="pm-header-block">
        <h2 class="pm-title" id="pm-title">${lp.cardName}</h2>
        <div class="pm-price-row">
          <span class="pm-price">${fmt(prod.pricePln)}</span>
          <span class="pm-vat">${d.tax_note}</span>
        </div>
      </div>

      ${lp.desc ? `<p class="pm-desc">${lp.desc}</p>` : ''}

      ${lp.specs && lp.specs.length ? `<ul class="pm-specs">${lp.specs.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}

      <div class="pm-size-block">
        <div class="field-head">
          <span>${d.size_label}: <strong>${state.modalSize}</strong></span>
          <button type="button" class="link-underline snappy" data-open-info="sizing">${d.size_guide_btn}</button>
        </div>
        <div class="size-grid${isSingleSize ? ' single' : ''}">
          ${prod.sizes.map(sz => `<button type="button" class="size-btn snappy${sz === state.modalSize ? ' active' : ''}" data-pm-size="${sz}">${sz}</button>`).join('')}
        </div>
      </div>

      <div class="pm-actions">
        <div class="purchase-row">
          <div class="qty-stepper" aria-label="Ilość">
            <button type="button" class="snappy" id="pm-qty-minus" aria-label="Zmniejsz ilość" ${isSoldOut ? 'disabled' : ''}>−</button>
            <span id="pm-qty-val">${state.modalQty}</span>
            <button type="button" class="snappy" id="pm-qty-plus" aria-label="Zwiększ ilość" ${isSoldOut ? 'disabled' : ''}>+</button>
          </div>
          <button type="button" class="btn-yellow snappy" id="pm-add-btn" ${isSoldOut ? 'disabled' : ''}>${isSoldOut ? stockLabel : d.btn_add_cart}</button>
        </div>
        <button type="button" class="btn-secondary snappy" id="pm-buy-btn" ${isSoldOut ? 'disabled' : ''}>${d.btn_buy_now}</button>
      </div>
    </div>
  `;

  bindModalCarouselDrag();
}

// ── Cart & Order Drawer ───────────────────────────────────────────────────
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

  document.getElementById('tab-step-cart').textContent = `${d.step_1} (${m.count})`;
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
        ${state.cart.map(item => {
          const prod = findProductBySku(item.sku);
          const lp = pLocale(prod);
          const key = `${item.sku}::${item.size}`;
          return `
            <div class="cart-item-row">
              <div class="cart-thumb-ph">${getProductCoverImage(prod) ? `<img src="${getProductCoverImage(prod)}" alt="${lp.cardName}">` : FOGGY_ICON_SVG}</div>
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
      if (PROMO_CODES[code]) { state.promo = code; save(); renderOrderDrawer(); }
      else document.getElementById('drawer-promo-msg').textContent = d.promo_err;
    });
    document.getElementById('go-to-checkout-btn').addEventListener('click', () => {
      state.orderStep = 'checkout';
      renderOrderDrawer();
    });
    return;
  }

  if (state.orderStep === 'checkout') {
    subEl.textContent = d.order_sub_checkout;
    if (state.cart.length === 0) { state.orderStep = 'cart'; renderOrderDrawer(); return; }

    bodyEl.innerHTML = `
      <form id="order-checkout-form" style="display:flex;flex-direction:column;gap:22px;">
        <div class="order-group">
          <div class="order-group-title">${d.grp_customer}</div>
          <div class="form-grid-2">
            <div class="form-field full"><label for="f-name">${d.lbl_name}</label><input id="f-name" required value="${state.form.name}" placeholder="${d.ph_name}"></div>
            <div class="form-field"><label for="f-email">${d.lbl_email}</label><input id="f-email" type="email" required value="${state.form.email}" placeholder="${d.ph_email}"></div>
            <div class="form-field"><label for="f-phone">${d.lbl_phone}</label><input id="f-phone" required value="${state.form.phone}" placeholder="${d.ph_phone}"></div>
          </div>
        </div>

        <div class="order-group">
          <div class="order-group-title">${d.grp_delivery}</div>
          <div class="choice-stack">
            ${d.deliveries.map(opt => {
              const cost = m.afterDisc >= FREE_SHIPPING_PLN || opt.costPln === 0 ? freeShipText : fmt(opt.costPln);
              return `
                <button type="button" class="choice-card snappy${state.delivery === opt.id ? ' selected' : ''}" data-set-del="${opt.id}">
                  <div class="choice-left"><span class="choice-radio"></span><div><div class="choice-title">${opt.title}</div><div class="choice-sub">${opt.sub}</div></div></div>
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
                <div class="choice-left"><span class="choice-radio"></span><div><div class="choice-title">${pay.title}</div><div class="choice-sub">${pay.sub}</div></div></div>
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

    bodyEl.querySelectorAll('[data-set-del]').forEach(btn => btn.addEventListener('click', () => { syncFormDraft(); state.delivery = btn.dataset.setDel; renderOrderDrawer(); }));
    bodyEl.querySelectorAll('[data-set-pay]').forEach(btn => btn.addEventListener('click', () => { syncFormDraft(); state.payment = btn.dataset.setPay; renderOrderDrawer(); }));
    document.getElementById('back-to-cart-btn').addEventListener('click', () => { syncFormDraft(); state.orderStep = 'cart'; renderOrderDrawer(); });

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
        if (data.paymentUrl) { window.location.href = data.paymentUrl; return; }
        state.lastOrder = { id: data.orderId, name: state.form.name, email: state.form.email, delivery: m.delObj.title, payment: payObj.title, total: fmt(data.totalPln || m.grandPln) };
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

// ── Native-Resolution Focal Liquid Pool WebGL Shader for "STORE" ──
// Point-centered around cursor (no long snake trail), larger organic morphing liquid pool, crisp clean letters, 120 FPS
function initLiquidStoreText() {
  const hero = document.getElementById('store-hero');
  const canvas = document.getElementById('store-liquid-canvas');
  if (!hero || !canvas) return;

  const gl =
    canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true }) ||
    canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return;

  const MAX_LOBES = 14;

  const vsSource = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const fsSource = `
    precision highp float;
    varying vec2 vUv;

    uniform sampler2D uSolidTex;
    uniform sampler2D uOutlineTex;
    uniform vec2 uRes;
    uniform float uTime;
    uniform float uSeed;
    uniform float uPresence;
    uniform vec4 uLobes[${MAX_LOBES}]; // xy = pos in [0..aspect, 0..1], z = radius, w = weight

    // Ultra-gentle low-frequency drift only (Jacobian < 0.06 -> mathematically 100% smooth, ZERO sharp kinks ever)
    vec2 gentleFlow(vec2 p, float t) {
      vec2 q = p * 3.4 + uSeed;
      return vec2(
        sin(q.y + t * 1.15) + 0.45 * cos(q.x * 1.3 - t * 0.9),
        cos(q.x - t * 1.05) + 0.45 * sin(q.y * 1.3 + t * 0.95)
      ) * 0.012;
    }

    void main() {
      vec2 texUv = vec2(vUv.x, 1.0 - vUv.y);
      vec4 solidCol = texture2D(uSolidTex, texUv);

      if (uPresence < 0.005 || solidCol.a < 0.002) {
        gl_FragColor = solidCol;
        return;
      }

      vec4 outlineCol = texture2D(uOutlineTex, texUv);
      float aspect = uRes.x / max(uRes.y, 1.0);
      vec2 p = vec2(texUv.x * aspect, texUv.y);
      vec2 wp = p + gentleFlow(p, uTime);

      // Pure C-infinity smooth Gaussian metaballs: buttery surface-tension necks, 100% rounded curves always
      float field = 0.0;
      for (int i = 0; i < ${MAX_LOBES}; i++) {
        vec4 lb = uLobes[i];
        float R = lb.z;
        if (R <= 0.001) continue;
        vec2 d = (wp - lb.xy) / R;
        float d2 = dot(d, d);
        field += exp(-d2 * 1.85) * lb.w;
      }

      // Soft, glossy, silky-smooth liquid boundary (zero jaggedness, zero hard cuts)
      float liquidMask = smoothstep(0.49, 0.56, field);
      gl_FragColor = mix(solidCol, outlineCol, liquidMask);
    }
  `;

  const fsBlurSource = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uSrcTex;
    uniform vec2 uTexelStep;
    uniform float uWrapY;

    vec4 sampleTile(vec2 uv) {
      if (uWrapY > 0.5) {
        uv.y = fract(uv.y);
      } else if (uv.x < 0.0 || uv.x > 1.0) {
        return vec4(0.0);
      }
      return texture2D(uSrcTex, clamp(uv, vec2(0.0), vec2(1.0)));
    }

    void main() {
      vec4 sum = sampleTile(vUv) * 0.155284;
      sum += (sampleTile(vUv + uTexelStep * 1.0) + sampleTile(vUv - uTexelStep * 1.0)) * 0.144213;
      sum += (sampleTile(vUv + uTexelStep * 2.0) + sampleTile(vUv - uTexelStep * 2.0)) * 0.115516;
      sum += (sampleTile(vUv + uTexelStep * 3.0) + sampleTile(vUv - uTexelStep * 3.0)) * 0.079801;
      sum += (sampleTile(vUv + uTexelStep * 4.0) + sampleTile(vUv - uTexelStep * 4.0)) * 0.047548;
      sum += (sampleTile(vUv + uTexelStep * 5.0) + sampleTile(vUv - uTexelStep * 5.0)) * 0.024442;
      sum += (sampleTile(vUv + uTexelStep * 6.0) + sampleTile(vUv - uTexelStep * 6.0)) * 0.010839;
      gl_FragColor = sum;
    }
  `;

  const fsMobileSource = `
    precision highp float;
    varying vec2 vUv;

    uniform sampler2D uSolidTex;
    uniform sampler2D uBlur0;
    uniform sampler2D uBlur1;
    uniform sampler2D uBlur2;
    uniform sampler2D uBlur3;
    uniform sampler2D uBlur4;
    uniform vec2 uRes;
    uniform float uCenterY;
    uniform float uPitchPx;
    uniform float uHalfCapPx;
    uniform float uScrollPx;

    vec4 sampleBlurLevel(vec2 uv, float level) {
      if (level <= 1.0) {
        return mix(texture2D(uBlur0, uv), texture2D(uBlur1, uv), level);
      } else if (level <= 2.0) {
        return mix(texture2D(uBlur1, uv), texture2D(uBlur2, uv), level - 1.0);
      } else if (level <= 3.0) {
        return mix(texture2D(uBlur2, uv), texture2D(uBlur3, uv), level - 2.0);
      }
      return mix(texture2D(uBlur3, uv), texture2D(uBlur4, uv), clamp(level - 3.0, 0.0, 1.0));
    }

    void main() {
      vec2 texUv = vec2(vUv.x, 1.0 - vUv.y);
      vec4 solidCol = texture2D(uSolidTex, texUv);

      float yPx = texUv.y * uRes.y;
      float cyPx = uCenterY * uRes.y;
      float dyPx = abs(yPx - cyPx);
      float maxDist = max(cyPx, uRes.y - cyPx);
      float normDist = clamp(dyPx / max(maxDist, 1.0), 0.0, 1.0);

      // Infinite seamless upward loop for outline copies above & below center STORE
      float shiftedY = yPx - cyPx + uPitchPx * 0.5 + uScrollPx;
      float rowIdx = floor(shiftedY / max(uPitchPx, 1.0));
      float tileV = fract(shiftedY / max(uPitchPx, 1.0));
      vec2 tileUv = vec2(texUv.x, tileV);

      // Whole-row center distance so outline letters NEVER slice in half or clash over solid STORE
      float rowCenterY = cyPx + rowIdx * uPitchPx - uScrollPx;
      float rowDyPx = abs(rowCenterY - cyPx);

      // Photoshop-style symmetric Tilt-Shift / Field Blur increasing continuously toward top & bottom
      float blurLevel = pow(smoothstep(0.06, 0.92, normDist), 1.08) * 4.0;
      vec4 outlineBlurred = sampleBlurLevel(tileUv, blurLevel);

      // Keep wide field-blurred yellow outlines luminous rather than thinning out prematurely
      float bokehBoost = 1.0 + blurLevel * 0.34;
      vec4 boosted = outlineBlurred * bokehBoost;
      float maxA = max(boosted.a, 0.0001);
      if (boosted.a > 1.0) {
        boosted /= maxA;
      }

      // Smooth whole-row focal clearance around center solid STORE + smooth edge dissolve at top/bottom
      float rowClear = smoothstep(uHalfCapPx * 2.25, uHalfCapPx * 3.15, rowDyPx);
      float edgeFade = 1.0 - smoothstep(0.84, 1.0, normDist);
      float opacity = mix(0.82, 0.60, normDist) * rowClear * edgeFade;

      vec4 bg = boosted * opacity;
      gl_FragColor = solidCol + bg * (1.0 - solidCol.a);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Liquid shader error:', gl.getShaderInfoLog(sh));
    }
    return sh;
  }

  function linkProgram(fsSrc) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vsSource));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(p);
    return p;
  }

  const prog = linkProgram(fsSource);
  const blurProg = linkProgram(fsBlurSource);
  const mobileProg = linkProgram(fsMobileSource);

  const quadBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const aPosLoc = gl.getAttribLocation(prog, 'aPos');
  const aPosBlurLoc = gl.getAttribLocation(blurProg, 'aPos');
  const aPosMobileLoc = gl.getAttribLocation(mobileProg, 'aPos');

  function bindQuad(loc) {
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  }

  const uSolidLoc = gl.getUniformLocation(prog, 'uSolidTex');
  const uOutlineLoc = gl.getUniformLocation(prog, 'uOutlineTex');
  const uResLoc = gl.getUniformLocation(prog, 'uRes');
  const uTimeLoc = gl.getUniformLocation(prog, 'uTime');
  const uSeedLoc = gl.getUniformLocation(prog, 'uSeed');
  const uPresenceLoc = gl.getUniformLocation(prog, 'uPresence');
  const uLobesLoc = gl.getUniformLocation(prog, 'uLobes');

  const uBlurSrcLoc = gl.getUniformLocation(blurProg, 'uSrcTex');
  const uBlurStepLoc = gl.getUniformLocation(blurProg, 'uTexelStep');
  const uBlurWrapYLoc = gl.getUniformLocation(blurProg, 'uWrapY');

  const uMobSolidLoc = gl.getUniformLocation(mobileProg, 'uSolidTex');
  const uMobBlurLocs = [
    gl.getUniformLocation(mobileProg, 'uBlur0'),
    gl.getUniformLocation(mobileProg, 'uBlur1'),
    gl.getUniformLocation(mobileProg, 'uBlur2'),
    gl.getUniformLocation(mobileProg, 'uBlur3'),
    gl.getUniformLocation(mobileProg, 'uBlur4')
  ];
  const uMobResLoc = gl.getUniformLocation(mobileProg, 'uRes');
  const uMobCenterYLoc = gl.getUniformLocation(mobileProg, 'uCenterY');
  const uMobPitchLoc = gl.getUniformLocation(mobileProg, 'uPitchPx');
  const uMobHalfCapLoc = gl.getUniformLocation(mobileProg, 'uHalfCapPx');
  const uMobScrollLoc = gl.getUniformLocation(mobileProg, 'uScrollPx');

  function makeTexture(unit) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
  }

  const solidTex = makeTexture(0);
  const outlineTex = makeTexture(1);
  const blurTextures = [0, 1, 2, 3, 4].map(() => makeTexture(2));
  const tempBlurTex = makeTexture(3);
  const blurFbo = gl.createFramebuffer();

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.useProgram(prog);
  gl.uniform1i(uSolidLoc, 0);
  gl.uniform1i(uOutlineLoc, 1);

  gl.useProgram(blurProg);
  gl.uniform1i(uBlurSrcLoc, 0);

  gl.useProgram(mobileProg);
  gl.uniform1i(uMobSolidLoc, 0);
  uMobBlurLocs.forEach((loc, idx) => gl.uniform1i(loc, idx + 1));

  const solidCanvas = document.createElement('canvas');
  const solidCtx = solidCanvas.getContext('2d');
  const outlineCanvas = document.createElement('canvas');
  const outlineCtx = outlineCanvas.getContext('2d');
  const tileCanvas = document.createElement('canvas');
  const tileCtx = tileCanvas.getContext('2d');

  let cssW = 1440;
  let cssH = 840;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let isMobileMode = false;
  let mobileCenterYNorm = 0.46;
  let mobilePitchPx = 140;
  let mobileHalfCapPx = 48;

  function allocTexture(tex, w, h) {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  }

  function runGaussianPass(srcTex, dstTex, w, h, stepX, stepY, wrapY) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, blurFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, dstTex, 0);
    gl.viewport(0, 0, w, h);
    gl.disable(gl.BLEND);
    gl.useProgram(blurProg);
    bindQuad(aPosBlurLoc);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, srcTex);
    gl.uniform2f(uBlurStepLoc, stepX, stepY);
    gl.uniform1f(uBlurWrapYLoc, wrapY);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function buildMobileBlurPyramid(tileW, tileH, scaleDpr) {
    allocTexture(tempBlurTex, tileW, tileH);
    for (let i = 1; i < blurTextures.length; i++) {
      allocTexture(blurTextures[i], tileW, tileH);
    }

    // Cascading 2-pass separable Gaussian blur (vertical wrap = seamless repeating rows)
    const stepCssPx = [0.7, 1.5, 2.85, 4.75];
    for (let i = 0; i < stepCssPx.length; i++) {
      const step = stepCssPx[i] * scaleDpr;
      runGaussianPass(blurTextures[i], tempBlurTex, tileW, tileH, step / tileW, 0, 0.0);
      runGaussianPass(tempBlurTex, blurTextures[i + 1], tileW, tileH, 0, step / tileH, 1.0);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  function rebuildWordTextures() {
    const pw = Math.max(1, Math.round(cssW * dpr));
    const ph = Math.max(1, Math.round(cssH * dpr));
    isMobileMode = cssW <= 768;

    canvas.width = pw;
    canvas.height = ph;
    solidCanvas.width = pw;
    solidCanvas.height = ph;

    solidCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    solidCtx.clearRect(0, 0, cssW, cssH);

    const testSize = 200;
    solidCtx.font = `700 ${testSize}px "Syncopate", sans-serif`;
    const measuredW = solidCtx.measureText('STORE').width || 800;
    const targetW = cssW * (isMobileMode ? 0.88 : 0.84);
    const fontSize = Math.min((targetW / measuredW) * testSize, cssH * 0.45);

    const cx = cssW * 0.5;
    const cy = cssH * (isMobileMode ? mobileCenterYNorm : 0.51);

    // 100% razor-sharp solid #feed01 yellow letters
    solidCtx.font = `700 ${fontSize}px "Syncopate", sans-serif`;
    solidCtx.textAlign = 'center';
    solidCtx.textBaseline = 'middle';
    solidCtx.fillStyle = '#feed01';
    solidCtx.fillText('STORE', cx, cy);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, solidTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, solidCanvas);

    if (isMobileMode) {
      const m = solidCtx.measureText('STORE');
      const capCssH =
        m.actualBoundingBoxAscent && m.actualBoundingBoxDescent
          ? m.actualBoundingBoxAscent + m.actualBoundingBoxDescent
          : fontSize * 0.72;
      const pitchCss = Math.max(36, Math.round(capCssH * 1.62));
      const tileW = pw;
      const tileH = Math.max(16, Math.round(pitchCss * dpr));

      mobilePitchPx = tileH;
      mobileHalfCapPx = capCssH * 0.5 * dpr;

      tileCanvas.width = tileW;
      tileCanvas.height = tileH;
      tileCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tileCtx.clearRect(0, 0, cssW, pitchCss);
      tileCtx.font = `700 ${fontSize}px "Syncopate", sans-serif`;
      tileCtx.textAlign = 'center';
      tileCtx.textBaseline = 'middle';
      tileCtx.lineJoin = 'miter';
      tileCtx.lineWidth = Math.max(1.75, fontSize * 0.025);
      tileCtx.strokeStyle = '#feed01';
      tileCtx.strokeText('STORE', cx, pitchCss * 0.5);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, blurTextures[0]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tileCanvas);

      buildMobileBlurPyramid(tileW, tileH, dpr);
    } else {
      // Desktop: full-canvas razor-sharp #feed01 yellow outline letters for liquid metaball reveal
      outlineCanvas.width = pw;
      outlineCanvas.height = ph;
      outlineCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      outlineCtx.clearRect(0, 0, cssW, cssH);
      outlineCtx.font = `700 ${fontSize}px "Syncopate", sans-serif`;
      outlineCtx.textAlign = 'center';
      outlineCtx.textBaseline = 'middle';
      outlineCtx.lineJoin = 'miter';
      outlineCtx.lineWidth = Math.max(2.2, fontSize * 0.012);
      outlineCtx.strokeStyle = '#feed01';
      outlineCtx.strokeText('STORE', cx, cy);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, outlineTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, outlineCanvas);
    }

    gl.viewport(0, 0, pw, ph);
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    cssW = Math.max(1, rect.width);
    cssH = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    rebuildWordTextures();
  }

  resize();
  window.addEventListener('resize', resize);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => rebuildWordTextures());
  }

  // 14 smooth Gaussian metaballs scaled ~1.30x uniformly (keeps exact same smooth lava-lamp proportions, just larger!)
  const seedOffset = Math.random() * 100;
  const lobesBuf = new Float32Array(MAX_LOBES * 4);
  const lobeSpecs = [
    // Core
    { r: 0.190, w: 0.68, orbitX: 0.016, orbitY: 0.011, freq: 0.95, phase: 0.0, lag: false },
    // 5 lush medium rounded arms shaping the big silhouette
    { r: 0.163, w: 0.56, orbitX: 0.150, orbitY: 0.081, freq: 1.25, phase: 0.7, lag: false },
    { r: 0.154, w: 0.55, orbitX: 0.163, orbitY: 0.076, freq: 1.12, phase: 2.0, lag: false },
    { r: 0.146, w: 0.54, orbitX: 0.137, orbitY: 0.099, freq: 1.42, phase: 3.3, lag: true },
    { r: 0.141, w: 0.54, orbitX: 0.154, orbitY: 0.091, freq: 1.30, phase: 4.5, lag: true },
    { r: 0.133, w: 0.54, orbitX: 0.172, orbitY: 0.068, freq: 1.55, phase: 5.7, lag: false },
    // 8 smaller lively rounded bumps & satellite droplets weaving in and out with creamy liquid necks
    { r: 0.099, w: 0.68, orbitX: 0.228, orbitY: 0.111, freq: 1.68, phase: 0.4, lag: false },
    { r: 0.094, w: 0.68, orbitX: 0.215, orbitY: 0.128, freq: 1.88, phase: 1.3, lag: false },
    { r: 0.089, w: 0.68, orbitX: 0.250, orbitY: 0.096, freq: 1.58, phase: 2.4, lag: true },
    { r: 0.083, w: 0.70, orbitX: 0.202, orbitY: 0.141, freq: 2.04, phase: 3.5, lag: false },
    { r: 0.078, w: 0.70, orbitX: 0.267, orbitY: 0.117, freq: 1.82, phase: 4.6, lag: true },
    { r: 0.073, w: 0.72, orbitX: 0.237, orbitY: 0.146, freq: 2.20, phase: 5.4, lag: false },
    { r: 0.068, w: 0.72, orbitX: 0.280, orbitY: 0.086, freq: 1.95, phase: 1.9, lag: false },
    { r: 0.063, w: 0.74, orbitX: 0.219, orbitY: 0.154, freq: 2.35, phase: 3.9, lag: true }
  ];

  let pointerActive = false;
  let targetX = 0.85;
  let targetY = 0.5;
  let curX = 0.85;
  let curY = 0.5;
  let lagX = 0.85;
  let lagY = 0.5;
  let presence = 0;

  window.addEventListener(
    'mousemove',
    e => {
      const rect = hero.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      pointerActive = inside;
      if (!inside) return;

      const aspect = rect.width / Math.max(rect.height, 1);
      const nx = ((e.clientX - rect.left) / rect.width) * aspect;
      const ny = (e.clientY - rect.top) / rect.height;

      if (presence < 0.02) {
        curX = nx;
        curY = ny;
        lagX = nx;
        lagY = ny;
      }
      targetX = nx;
      targetY = ny;
    },
    { passive: true }
  );

  document.documentElement.addEventListener('mouseleave', () => {
    pointerActive = false;
  });

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let prevNow = performance.now();
  let mobileScrollPx = 0;

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min((now - prevNow) / 1000, 0.05);
    prevNow = now;
    const tSec = now * 0.001;

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    if (isMobileMode) {
      if (!prefersReducedMotion) {
        // Steady hypnotic upward infinity loop (~28 CSS px/sec)
        mobileScrollPx = (mobileScrollPx + 28 * dpr * dt) % Math.max(mobilePitchPx, 1);
      }

      gl.useProgram(mobileProg);
      bindQuad(aPosMobileLoc);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, solidTex);
      for (let i = 0; i < blurTextures.length; i++) {
        gl.activeTexture(gl.TEXTURE1 + i);
        gl.bindTexture(gl.TEXTURE_2D, blurTextures[i]);
      }
      gl.uniform2f(uMobResLoc, canvas.width, canvas.height);
      gl.uniform1f(uMobCenterYLoc, mobileCenterYNorm);
      gl.uniform1f(uMobPitchLoc, mobilePitchPx);
      gl.uniform1f(uMobHalfCapLoc, mobileHalfCapPx);
      gl.uniform1f(uMobScrollLoc, mobileScrollPx);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return;
    }

    // Smooth fade-in & noticeably longer, viscous decay on leave
    const presEase = 1 - Math.exp(-(pointerActive ? 9.5 : 3.2) * dt);
    presence += ((pointerActive ? 1 : 0) - presence) * presEase;

    // Heavier buttery fluid delay + creamy elastic lag lobes
    curX += (targetX - curX) * (1 - Math.exp(-6.2 * dt));
    curY += (targetY - curY) * (1 - Math.exp(-6.2 * dt));
    lagX += (curX - lagX) * (1 - Math.exp(-3.4 * dt));
    lagY += (curY - lagY) * (1 - Math.exp(-3.4 * dt));

    if (presence > 0.004) {
      for (let i = 0; i < MAX_LOBES; i++) {
        const sp = lobeSpecs[i];
        const anchorX = sp.lag ? lagX : curX;
        const anchorY = sp.lag ? lagY : curY;
        // Lissajous + breathing radial motion so droplets stretch, curve, pinch off and fuse organically
        const ang1 = tSec * sp.freq + sp.phase + seedOffset;
        const ang2 = tSec * (sp.freq * 0.77) + sp.phase * 1.55;
        const radialSwing = 0.78 + 0.34 * Math.sin(tSec * (sp.freq * 0.62) + sp.phase * 2.1);
        const ox = Math.cos(ang1) * sp.orbitX * radialSwing;
        const oy = Math.sin(ang2) * sp.orbitY * radialSwing;
        const pulse = 0.88 + 0.18 * Math.sin(tSec * (sp.freq * 1.25) + sp.phase);

        const o = i * 4;
        lobesBuf[o] = anchorX + ox;
        lobesBuf[o + 1] = anchorY + oy;
        lobesBuf[o + 2] = sp.r * pulse * presence;
        lobesBuf[o + 3] = sp.w * presence;
      }
    }

    gl.useProgram(prog);
    bindQuad(aPosLoc);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, solidTex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, outlineTex);
    gl.uniform2f(uResLoc, canvas.width, canvas.height);
    gl.uniform1f(uTimeLoc, tSec);
    gl.uniform1f(uSeedLoc, seedOffset);
    gl.uniform1f(uPresenceLoc, presence);
    if (presence > 0.004) {
      gl.uniform4fv(uLobesLoc, lobesBuf);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  requestAnimationFrame(tick);
}

// ── Overlays & Language ───────────────────────────────────────────────────
const backdrop = document.getElementById('backdrop');

function closeOverlays(hideBackdrop = true) {
  document.getElementById('product-modal').classList.remove('open');
  document.getElementById('order-drawer').classList.remove('open');
  document.getElementById('info-modal').classList.remove('open');
  if (hideBackdrop) { backdrop.classList.remove('open'); setModalScrollLock(false); }
}
function openOrderDrawer(step = 'cart') {
  closeOverlays(false);
  state.orderStep = step;
  renderOrderDrawer();
  backdrop.classList.add('open');
  setModalScrollLock(true);
  document.getElementById('order-drawer').classList.add('open');
}
function openInfo(key) {
  const info = t().info[key];
  if (!info) return;
  closeOverlays(false);
  document.getElementById('info-modal-title').textContent = info.title;
  document.getElementById('info-modal-body').innerHTML = info.html;
  backdrop.classList.add('open');
  setModalScrollLock(true);
  document.getElementById('info-modal').classList.add('open');
}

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

function initMatrix() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
  document.querySelectorAll('.matrix-text').forEach(el => {
    el.addEventListener('mouseenter', () => {
      const orig = el.dataset.value || el.textContent;
      let iter = 0;
      clearInterval(el._iv);
      el._iv = setInterval(() => {
        el.textContent = orig.split('').map((ch, idx) => (idx < iter || ch === ' ' ? orig[idx] : chars[Math.floor(Math.random() * chars.length)])).join('');
        if (iter >= orig.length) { clearInterval(el._iv); el.textContent = orig; }
        iter += 0.6;
      }, 28);
    });
  });
}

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
  document.addEventListener('click', e => { if (e.button !== 2) menu.classList.remove('show'); });
}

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
      cursorX += (rect.left + rect.width / 2 - cursorX) * 0.38;
      cursorY += (rect.top + rect.height / 2 - cursorY) * 0.38;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      cursor.style.width = `${rect.width + 12}px`;
      cursor.style.height = `${rect.height + 12}px`;
    } else {
      if (mode === 'cursor-snappy') setCursorState('cursor-default', '', null);
      cursorX += (mouseX - cursorX) * 0.22;
      cursorY += (mouseY - cursorY) * 0.22;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      if (mode === 'cursor-scan') { cursor.style.width = '46px'; cursor.style.height = '46px'; }
      else if (mode === 'cursor-warning') { cursor.style.width = '28px'; cursor.style.height = '28px'; }
      else { cursor.style.width = '20px'; cursor.style.height = '20px'; }
    }
    requestAnimationFrame(animate);
  }
  animate();

  function evaluateTarget(target) {
    if (!target || target.nodeType !== 1) return;
    if (target.closest('input, textarea, select')) { hidden = true; setCursorState('cursor-default', '', null); return; }
    hidden = false;

    const warnTarget = target.closest('[data-cursor-mode="cursor-warning"]');
    if (warnTarget) { setCursorState('cursor-warning', warnTarget.dataset.cursorText || '[ WARNING ]', null); return; }

    const snapTarget = target.closest('.snappy, a, button');
    if (snapTarget) { setCursorState('cursor-snappy', '', snapTarget); return; }

    const scanTarget = target.closest('[data-cursor-mode="cursor-scan"]');
    if (scanTarget) { setCursorState('cursor-scan', scanTarget.dataset.cursorText || '[ INSPECT ]', null); return; }

    const section = target.closest('section, header, footer, [data-cursor]');
    setCursorState(section && section.dataset.cursor ? section.dataset.cursor : 'cursor-default', '', null);
  }

  window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; evaluateTarget(e.target); });
  window.addEventListener('scroll', () => {
    const under = document.elementFromPoint(mouseX, mouseY);
    if (under) evaluateTarget(under);
    else setCursorState('cursor-default', '', null);
  }, { passive: true });
  document.addEventListener('click', () => {
    requestAnimationFrame(() => {
      const under = document.elementFromPoint(mouseX, mouseY);
      if (under) evaluateTarget(under);
    });
  });
  document.addEventListener('mousedown', () => { clicking = true; cursor.classList.add('cursor-clicking'); });
  document.addEventListener('mouseup', () => { clicking = false; cursor.classList.remove('cursor-clicking'); });
  document.documentElement.addEventListener('mouseleave', () => { hidden = true; cursor.classList.add('cursor-hidden'); });
  document.documentElement.addEventListener('mouseenter', () => { hidden = false; cursor.classList.remove('cursor-hidden'); });
}

function initPreloader() {
  const preloader = document.getElementById('preloader');
  const preloaderText = document.getElementById('preloader-text');
  if (!preloader || !preloaderText) {
    document.body.classList.remove('is-loading');
    document.body.classList.add('hero-revealed');
    return;
  }

  const originalText = 'INITIALIZING STORE...';
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

  const loaderInterval = setInterval(() => {
    preloaderText.innerText = originalText
      .split('')
      .map(c => (c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]))
      .join('');
  }, 50);

  setTimeout(() => {
    clearInterval(loaderInterval);
    preloaderText.innerText = 'STORE_READY // ACCESS_GRANTED';
    setTimeout(() => {
      preloader.style.opacity = '0';
      document.body.classList.remove('is-loading');
      // Trigger choreographed hero entrance: 3D T-shirt appears first, then STORE rises from below behind it
      requestAnimationFrame(() => {
        document.body.classList.add('hero-revealed');
      });
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 480);
    }, 300);
  }, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initMatrix();
  initContextMenu();
  initCustomCursor();
  initLiquidStoreText();
  applyAll();
  loadLiveStoreConfig();

  initHeroTee3D(teeSnapshotUrl => {
    teeSnapshotCache = teeSnapshotUrl;
    const tee = PRODUCTS.find(p => p.sku === 'FG-TEE' || p.id === 'tee');
    if (tee && teeSnapshotUrl) {
      tee.image = teeSnapshotUrl;
      renderProductsGrid();
      if (state.activeProductId === tee.id && document.getElementById('product-modal').classList.contains('open')) renderProductModal();
      if (document.getElementById('order-drawer').classList.contains('open')) renderOrderDrawer();
    }
  });

  document.querySelectorAll('[data-lang]').forEach(btn => btn.addEventListener('click', () => { state.lang = btn.dataset.lang; save(); applyAll(); }));
  document.querySelectorAll('[data-currency]').forEach(btn => btn.addEventListener('click', () => { state.currency = btn.dataset.currency; save(); applyAll(); }));

  // Clicking any product card OR its "KUP TERAZ" button opens Product Details Modal
  const productsGrid = document.getElementById('products-grid');
  productsGrid.addEventListener('click', e => {
    const openEl = e.target.closest('[data-open-product]');
    if (openEl) openProductModal(openEl.dataset.openProduct);
  });

  productsGrid.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const openEl = e.target.closest('[data-open-product]');
    if (!openEl) return;
    e.preventDefault();
    openProductModal(openEl.dataset.openProduct);
  });

  document.getElementById('pm-content').addEventListener('click', e => {
    if (e.target.closest('#pm-prev')) { goToModalSlide(state.modalViewIdx - 1, true); return; }
    if (e.target.closest('#pm-next')) { goToModalSlide(state.modalViewIdx + 1, true); return; }
    const viewBtn = e.target.closest('[data-pm-view]');
    if (viewBtn) { goToModalSlide(Number(viewBtn.dataset.pmView), true); return; }
    const sizeBtn = e.target.closest('[data-pm-size]');
    if (sizeBtn) {
      state.modalSize = sizeBtn.dataset.pmSize;
      document.querySelectorAll('[data-pm-size]').forEach(b => b.classList.toggle('active', b.dataset.pmSize === state.modalSize));
      const szStrong = document.querySelector('#pm-content .field-head strong');
      if (szStrong) szStrong.textContent = state.modalSize;
      return;
    }
    if (e.target.closest('#pm-qty-minus')) { state.modalQty = Math.max(1, state.modalQty - 1); document.getElementById('pm-qty-val').textContent = state.modalQty; return; }
    if (e.target.closest('#pm-qty-plus')) { state.modalQty = Math.min(10, state.modalQty + 1); document.getElementById('pm-qty-val').textContent = state.modalQty; return; }
    if (e.target.closest('#pm-add-btn')) { const prod = findProductById(state.activeProductId); addItem(prod.sku, state.modalSize, state.modalQty, 'cart'); return; }
    if (e.target.closest('#pm-buy-btn')) { const prod = findProductById(state.activeProductId); addItem(prod.sku, state.modalSize, state.modalQty, 'checkout'); }
  });

  // Prevent background main-page scrolling whenever any modal/checkout drawer is open
  backdrop.addEventListener('wheel', e => e.preventDefault(), { passive: false });
  backdrop.addEventListener('touchmove', e => e.preventDefault(), { passive: false });

  document.getElementById('open-order-btn').addEventListener('click', () => openOrderDrawer('cart'));

  document.getElementById('order-steps').addEventListener('click', e => {
    const tab = e.target.closest('[data-order-step]');
    if (!tab) return;
    if (tab.dataset.orderStep === 'checkout' && state.cart.length === 0) return;
    state.orderStep = tab.dataset.orderStep;
    renderOrderDrawer();
  });

  document.getElementById('order-body').addEventListener('click', e => {
    const rem = e.target.closest('[data-remove]');
    if (rem) { const [sku, size] = rem.dataset.remove.split('::'); state.cart = state.cart.filter(i => !(i.sku === sku && i.size === size)); save(); renderOrderDrawer(); return; }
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
    if (e.target.closest('[data-close]') || e.target === backdrop) { closeOverlays(true); return; }
    const infoBtn = e.target.closest('[data-open-info]');
    if (infoBtn) openInfo(infoBtn.dataset.openInfo);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeOverlays(true); return; }
    if (document.getElementById('product-modal').classList.contains('open') && state.activeProductId) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goToModalSlide(state.modalViewIdx + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goToModalSlide(state.modalViewIdx - 1, true); }
    }
  });
});
