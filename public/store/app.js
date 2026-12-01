/* ==========================================================================
   FoGGy // STORE — Liquid STORE Outline + Oversized 3D Tee + Clean Storefront
   Products: HAT (FG-HAT), BLUZA (FG-HOD), KOSZULKA (FG-TEE)
   ========================================================================== */

import { initHeroTee3D } from './tee3d.js?v=19';

const EUR_RATE = 4.25;
const FREE_SHIPPING_PLN = 350;
const PROMO_CODES = {
  BALCONY10: { percent: 10, label: 'BALCONY10 (-10%)' },
  FOGGYVIP: { percent: 15, label: 'FOGGYVIP (-15%)' }
};

const FOGGY_ICON_SVG = `<svg viewBox="0 0 546 381" aria-hidden="true"><path d="M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z"/></svg>`;

const PRODUCTS = [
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
    btn_buy_now: 'KUP TERAZ [→]',
    close_cursor: '[ ZAMKNIJ ]',
    remove_cursor: '[ USUŃ ]',
    pol_privacy: 'POLITYKA PRYWATNOŚCI',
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
    btn_buy_now: 'BUY NOW [→]',
    close_cursor: '[ CLOSE ]',
    remove_cursor: '[ REMOVE ]',
    pol_privacy: 'PRIVACY POLICY',
    pol_terms: 'TERMS & CONDITIONS',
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

function renderProductVisual(prod) {
  const lp = pLocale(prod);
  if (prod.image) {
    return `<img class="product-render-img" src="${prod.image}" alt="${lp.cardName}">`;
  }
  return `
    <div class="studio-placeholder">
      ${FOGGY_ICON_SVG}
      <div class="studio-placeholder-title">${lp.shortName}</div>
    </div>
  `;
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
        <div class="product-frame">
          <div class="frame-corner tl"></div>
          <div class="frame-corner tr"></div>
          <div class="frame-corner bl"></div>
          <div class="frame-corner br"></div>
          <div class="frame-visual">${renderProductVisual(prod)}</div>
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

// ── Product Details Modal ─────────────────────────────────────────────────
function openProductModal(productId) {
  const prod = findProductById(productId);
  state.activeProductId = prod.id;
  state.modalViewIdx = 0;
  state.modalSize = prod.defaultSize;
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

  document.getElementById('pm-content').innerHTML = `
    <div class="pm-gallery">
      <div class="pm-stage" data-cursor-mode="cursor-scan" data-cursor-text="[ ${prod.sku} // ${view.code} ]">
        <div class="corner tl"></div><div class="corner tr"></div>
        <div class="corner bl"></div><div class="corner br"></div>
        <div class="pm-stage-visual">${renderProductVisual(prod)}</div>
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
      <ul class="pm-specs">${lp.specs.map(s => `<li>${s}</li>`).join('')}</ul>
      <div>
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
        ${state.cart.map(item => {
          const prod = findProductBySku(item.sku);
          const lp = pLocale(prod);
          const key = `${item.sku}::${item.size}`;
          return `
            <div class="cart-item-row">
              <div class="cart-thumb-ph">${prod.image ? `<img src="${prod.image}" alt="${lp.cardName}">` : FOGGY_ICON_SVG}</div>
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

// ── Native-Resolution WebGL Fragment Shader Fluid Metaball Simulation for "STORE" ──
// Zero upscaling blur — sub-pixel fwidth() anti-aliased razor-sharp liquid edges at native DPR & 120 FPS
function initLiquidStoreText() {
  const hero = document.getElementById('store-hero');
  const canvas = document.getElementById('store-liquid-canvas');
  if (!hero || !canvas) return;

  const gl =
    canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true }) ||
    canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return;

  const MAX_PARCELS = 32;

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
    uniform int uCount;
    uniform vec4 uParcels[${MAX_PARCELS}]; // xy = px in [0..aspect, 0..1], z = radius, w = fade
    uniform vec4 uVel[${MAX_PARCELS}];     // xy = unit flow dir, z = stretch, w = unused

    // Smooth analytic 2D flow warp so every liquid edge curves organically at native resolution
    vec2 fluidWarp(vec2 p, float t) {
      vec2 q = p * 7.5 + uSeed;
      float w1 = sin(q.x * 1.4 + t * 1.35 + cos(q.y * 1.6 - t * 1.05));
      float w2 = cos(q.y * 1.5 - t * 1.2 + sin(q.x * 1.7 + t * 0.95));
      float w3 = sin((q.x + q.y) * 2.4 - t * 1.9) * 0.45;
      float w4 = cos((q.x - q.y) * 2.6 + t * 1.7) * 0.45;
      return vec2(w1 + w3, w2 + w4) * 0.0145;
    }

    void main() {
      vec2 texUv = vec2(vUv.x, 1.0 - vUv.y);
      vec4 solidCol = texture2D(uSolidTex, texUv);
      vec4 outlineCol = texture2D(uOutlineTex, texUv);

      if (uCount == 0 || (solidCol.a < 0.002 && outlineCol.a < 0.002)) {
        gl_FragColor = solidCol;
        return;
      }

      float aspect = uRes.x / max(uRes.y, 1.0);
      vec2 p = vec2(texUv.x * aspect, texUv.y);

      // Native-pixel organic liquid warp
      vec2 wp = p + fluidWarp(p, uTime);

      float field = 0.0;
      for (int i = 0; i < ${MAX_PARCELS}; i++) {
        if (i >= uCount) break;
        vec4 par = uParcels[i];
        float R = par.z;
        if (R <= 0.0001) continue;

        vec2 d = wp - par.xy;
        vec4 vel = uVel[i];
        vec2 dir = vel.xy;
        float stretch = vel.z;

        // Project onto parcel flow axis for elongated fluid ribbons & teardrop tails
        float along = dot(d, dir);
        float across = d.x * (-dir.y) + d.y * dir.x;
        vec2 sd = vec2(along / (R * stretch), across / (R / sqrt(stretch)));
        float d2 = dot(sd, sd);
        if (d2 < 1.0) {
          float w = 1.0 - d2;
          field += w * w * par.w;
        }
      }

      // Razor-sharp native-resolution smooth liquid boundary (zero upscaling blur, 100% WebGL1/2 compatible)
      float liquidMask = smoothstep(0.422, 0.448, field);

      // Mix crisp solid STORE and crisp outline STORE cleanly
      vec4 col = mix(solidCol, outlineCol, liquidMask);
      gl_FragColor = col;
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

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSource));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSource));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const quadBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPosLoc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPosLoc);
  gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

  const uSolidLoc = gl.getUniformLocation(prog, 'uSolidTex');
  const uOutlineLoc = gl.getUniformLocation(prog, 'uOutlineTex');
  const uResLoc = gl.getUniformLocation(prog, 'uRes');
  const uTimeLoc = gl.getUniformLocation(prog, 'uTime');
  const uSeedLoc = gl.getUniformLocation(prog, 'uSeed');
  const uCountLoc = gl.getUniformLocation(prog, 'uCount');
  const uParcelsLoc = gl.getUniformLocation(prog, 'uParcels');
  const uVelLoc = gl.getUniformLocation(prog, 'uVel');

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
  gl.uniform1i(uSolidLoc, 0);
  gl.uniform1i(uOutlineLoc, 1);

  const solidCanvas = document.createElement('canvas');
  const solidCtx = solidCanvas.getContext('2d');
  const outlineCanvas = document.createElement('canvas');
  const outlineCtx = outlineCanvas.getContext('2d');

  let cssW = 1440;
  let cssH = 840;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function rebuildWordTextures() {
    const pw = Math.max(1, Math.round(cssW * dpr));
    const ph = Math.max(1, Math.round(cssH * dpr));
    canvas.width = pw;
    canvas.height = ph;
    solidCanvas.width = pw;
    solidCanvas.height = ph;
    outlineCanvas.width = pw;
    outlineCanvas.height = ph;
    gl.viewport(0, 0, pw, ph);

    solidCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    solidCtx.clearRect(0, 0, cssW, cssH);

    const testSize = 200;
    solidCtx.font = `700 ${testSize}px "Syncopate", sans-serif`;
    const measuredW = solidCtx.measureText('STORE').width || 800;
    const targetW = cssW * (cssW < 768 ? 0.88 : 0.84);
    const fontSize = Math.min((targetW / measuredW) * testSize, cssH * 0.45);

    const cx = cssW * 0.5;
    const cy = cssH * 0.51;

    solidCtx.font = `700 ${fontSize}px "Syncopate", sans-serif`;
    solidCtx.textAlign = 'center';
    solidCtx.textBaseline = 'middle';
    solidCtx.fillStyle = '#feed01';
    solidCtx.fillText('STORE', cx, cy);

    outlineCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    outlineCtx.clearRect(0, 0, cssW, cssH);
    outlineCtx.font = `700 ${fontSize}px "Syncopate", sans-serif`;
    outlineCtx.textAlign = 'center';
    outlineCtx.textBaseline = 'middle';
    outlineCtx.lineJoin = 'miter';
    outlineCtx.lineWidth = Math.max(2, fontSize * 0.0115);
    outlineCtx.strokeStyle = '#feed01';
    outlineCtx.strokeText('STORE', cx, cy);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, solidTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, solidCanvas);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, outlineTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, outlineCanvas);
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

  // Fluid parcel physics in aspect-corrected normalized space: x in [0..aspect], y in [0..1]
  const parcels = [];
  const seedOffset = Math.random() * 100;
  const parcelsBuf = new Float32Array(MAX_PARCELS * 4);
  const velBuf = new Float32Array(MAX_PARCELS * 4);

  let pointerActive = false;
  let fx = 0.8;
  let fy = 0.5;
  let prevFx = fx;
  let prevFy = fy;
  let emitAccum = 0;

  function spawnParcel(x, y, vx, vy, radius, life) {
    if (parcels.length >= MAX_PARCELS) {
      let oldestIdx = 0;
      for (let i = 1; i < parcels.length; i++) {
        if (parcels[i].life < parcels[oldestIdx].life) oldestIdx = i;
      }
      parcels.splice(oldestIdx, 1);
    }
    parcels.push({ x, y, vx, vy, r: radius, age: 0, life, maxLife: life, seed: Math.random() * Math.PI * 2 });
  }

  function curlVelocity(x, y, t) {
    const sx = x * 5.2 + seedOffset;
    const sy = y * 5.8 + seedOffset * 0.7;
    const e = 0.01;
    const psi = (px, py) =>
      Math.sin(px + t * 0.85) * Math.cos(py - t * 0.7) +
      0.55 * Math.sin(px * 1.9 - py * 1.5 + t * 1.2) +
      0.28 * Math.cos(px * 0.7 + py * 2.2 - t * 0.95);
    const dPsiDy = (psi(sx, sy + e) - psi(sx, sy - e)) / (2 * e);
    const dPsiDx = (psi(sx + e, sy) - psi(sx - e, sy)) / (2 * e);
    return [dPsiDy * 0.14, -dPsiDx * 0.14];
  }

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
      const dvx = nx - fx;
      const dvy = ny - fy;
      prevFx = fx;
      prevFy = fy;
      fx = nx;
      fy = ny;

      const speed = Math.hypot(dvx, dvy);
      if (speed > 0.004) {
        const steps = Math.min(3, Math.max(1, Math.floor(speed / 0.025)));
        for (let s = 0; s < steps; s++) {
          const frac = (s + 1) / steps;
          const ix = prevFx + dvx * frac;
          const iy = prevFy + dvy * frac;
          const ang = Math.atan2(dvy, dvx) + (Math.random() - 0.5) * 0.85;
          const jet = Math.min(speed * 1.45, 0.24) * (0.45 + Math.random() * 0.8);
          spawnParcel(
            ix + (Math.random() - 0.5) * 0.018,
            iy + (Math.random() - 0.5) * 0.018,
            Math.cos(ang) * jet,
            Math.sin(ang) * jet * 0.75,
            0.052 + Math.random() * 0.036 + Math.min(speed * 0.12, 0.02),
            0.44 + Math.random() * 0.28
          );
        }
        if (speed > 0.035 && Math.random() < 0.45) {
          const ang = Math.atan2(dvy, dvx) + (Math.random() - 0.5) * 0.5;
          const sp = Math.min(speed * 2.1, 0.36);
          spawnParcel(
            nx,
            ny,
            Math.cos(ang) * sp,
            Math.sin(ang) * sp * 0.65,
            0.038 + Math.random() * 0.024,
            0.36 + Math.random() * 0.24
          );
        }
      }
    },
    { passive: true }
  );

  document.documentElement.addEventListener('mouseleave', () => {
    pointerActive = false;
  });

  let prevNow = performance.now();

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min((now - prevNow) / 1000, 0.05);
    prevNow = now;
    const tSec = now * 0.001;

    if (pointerActive) {
      emitAccum += dt;
      if (emitAccum >= 0.048) {
        emitAccum = 0;
        const [cxV, cyV] = curlVelocity(fx, fy, tSec);
        const randAng = Math.random() * Math.PI * 2;
        spawnParcel(
          fx + Math.cos(randAng) * (0.01 + Math.random() * 0.022),
          fy + Math.sin(randAng) * (0.01 + Math.random() * 0.018),
          cxV * 0.7 + Math.cos(randAng) * (0.032 + Math.random() * 0.052),
          cyV * 0.55 + Math.sin(randAng) * (0.024 + Math.random() * 0.038),
          0.055 + Math.random() * 0.034,
          0.46 + Math.random() * 0.26
        );
      }
    }

    for (let i = parcels.length - 1; i >= 0; i--) {
      const p = parcels[i];
      p.age += dt;
      p.life -= dt;
      if (p.life <= 0) {
        parcels.splice(i, 1);
        continue;
      }

      const [curlX, curlY] = curlVelocity(p.x, p.y, tSec);
      p.vx += curlX * dt * 1.45;
      p.vy += curlY * dt * 1.2;

      for (let j = i - 1; j >= 0; j--) {
        const q = parcels[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const d2 = dx * dx + dy * dy;
        const minDist = (p.r + q.r) * 0.65;
        if (d2 > 0.00002 && d2 < minDist * minDist) {
          const dist = Math.sqrt(d2);
          const push = ((minDist - dist) / minDist) * 0.16 * dt;
          const nx = dx / dist;
          const ny = dy / dist;
          p.vx += nx * push;
          p.vy += ny * push;
          q.vx -= nx * push;
          q.vy -= ny * push;
        }
      }

      const drag = Math.exp(-2.6 * dt);
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    const count = Math.min(parcels.length, MAX_PARCELS);
    for (let i = 0; i < count; i++) {
      const p = parcels[i];
      const lifeRatio = p.life / p.maxLife;
      const growIn = Math.min(1, p.age * 11.0);
      const fadeOut = Math.sin(lifeRatio * Math.PI * 0.5);
      const R = p.r * growIn * (0.28 + 0.85 * fadeOut);

      const speed = Math.hypot(p.vx, p.vy);
      const stretch = 1.0 + Math.min(speed * 3.8, 1.45);
      const dx = speed > 0.004 ? p.vx / speed : Math.cos(p.seed);
      const dy = speed > 0.004 ? p.vy / speed : Math.sin(p.seed);

      const o = i * 4;
      parcelsBuf[o] = p.x;
      parcelsBuf[o + 1] = p.y;
      parcelsBuf[o + 2] = R;
      parcelsBuf[o + 3] = fadeOut;

      velBuf[o] = dx;
      velBuf[o + 1] = dy;
      velBuf[o + 2] = stretch;
      velBuf[o + 3] = 0;
    }

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.uniform2f(uResLoc, canvas.width, canvas.height);
    gl.uniform1f(uTimeLoc, tSec);
    gl.uniform1f(uSeedLoc, seedOffset);
    gl.uniform1i(uCountLoc, count);
    if (count > 0) {
      gl.uniform4fv(uParcelsLoc, parcelsBuf);
      gl.uniform4fv(uVelLoc, velBuf);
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
  if (hideBackdrop) { backdrop.classList.remove('open'); document.body.classList.remove('modal-open'); }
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

  initHeroTee3D(teeSnapshotUrl => {
    const tee = PRODUCTS.find(p => p.id === 'tee');
    if (tee && teeSnapshotUrl) {
      tee.image = teeSnapshotUrl;
      renderProductsGrid();
      if (state.activeProductId === 'tee' && document.getElementById('product-modal').classList.contains('open')) renderProductModal();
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
    const viewBtn = e.target.closest('[data-pm-view]');
    if (viewBtn) { state.modalViewIdx = Number(viewBtn.dataset.pmView); renderProductModal(); return; }
    const sizeBtn = e.target.closest('[data-pm-size]');
    if (sizeBtn) { state.modalSize = sizeBtn.dataset.pmSize; renderProductModal(); return; }
    if (e.target.closest('#pm-qty-minus')) { state.modalQty = Math.max(1, state.modalQty - 1); document.getElementById('pm-qty-val').textContent = state.modalQty; return; }
    if (e.target.closest('#pm-qty-plus')) { state.modalQty = Math.min(10, state.modalQty + 1); document.getElementById('pm-qty-val').textContent = state.modalQty; return; }
    if (e.target.closest('#pm-add-btn')) { const prod = findProductById(state.activeProductId); addItem(prod.sku, state.modalSize, state.modalQty, 'cart'); return; }
    if (e.target.closest('#pm-buy-btn')) { const prod = findProductById(state.activeProductId); addItem(prod.sku, state.modalSize, state.modalQty, 'checkout'); }
  });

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
      const prod = findProductById(state.activeProductId);
      const total = pLocale(prod).views.length;
      if (e.key === 'ArrowRight') { state.modalViewIdx = (state.modalViewIdx + 1) % total; renderProductModal(); }
      else if (e.key === 'ArrowLeft') { state.modalViewIdx = (state.modalViewIdx + total - 1) % total; renderProductModal(); }
    }
  });
});
