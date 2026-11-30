/* ==========================================================================
   FoGGy // STORE — Full Flagship Storefront Controller
   - Big Hero + Multi-Photo Placeholder Carousel + Lookbook + Coming Soon
   - Right-side ultra-legible Order Drawer (Cart + Checkout)
   - Default Polish (PL) + Full English (EN) language switch
   - Zero AI images, zero "playtest" strings anywhere
   ========================================================================== */

(() => {
  'use strict';

  const EUR_RATE = 4.25;
  const TEE_PRICE_PLN = 179;
  const FREE_SHIPPING_PLN = 350;
  const PROMO_CODES = {
    BALCONY10: { percent: 10, label: 'BALCONY10 (-10%)' },
    FOGGYVIP: { percent: 15, label: 'FOGGYVIP (-15%)' }
  };

  const FOGGY_ICON_SVG = `<svg viewBox="0 0 546 381" aria-hidden="true"><path d="M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z"/></svg>`;

  const I18N = {
    pl: {
      page_title: 'FoGGy // STORE',
      nav_product: 'T-SHIRT',
      nav_lookbook: 'LOOKBOOK',
      nav_collection: 'KOLEKCJA',
      nav_sizing: 'ROZMIARY',
      nav_order: 'ZAMÓWIENIE',
      hero_edition: 'OFICJALNY SKLEP MARKI',
      hero_pill: 'DROP 01 AKTYWNY — WYSYŁKA 24H',
      hero_sub:
        'Oficjalna linia odzieżowa FoGGy. Drop 01 otwiera ciężki T-shirt 280 GSM uszyty w Polsce — kolejne elementy kolekcji #BALCONYBOY już wkrótce.',
      hero_cta_main: 'KUP T-SHIRT DROP 01 [↓]',
      hero_cta_sec: 'ZOBACZ KOLEKCJĘ [04]',
      hm1_k: 'AKTUALNY DROP',
      hm2_k: 'WYSYŁKA',
      hm2_v: '24H Z WARSZAWY (PL & UE)',
      hm3_k: 'DARMOWA DOSTAWA',
      hm3_v: (amt) => `OD ${amt}`,
      hm4_k: 'KOLEJNE POZYCJE',
      hm4_v: 'WKRÓTCE WIĘCEJ // 2026',
      sec1_title: 'DROP 01 // T-SHIRT',
      sec1_meta: '5 UJĘĆ W GALERII // WYBIERZ ROZMIAR',
      ph_main: 'TU BĘDZIE ZDJĘCIE',
      slides: [
        { num: '01', short: 'PRZÓD', title: 'UJĘCIE 01 // PRZÓD', desc: 'Główne zdjęcie studyjne przodu koszulki na ciemnym tle.' },
        { num: '02', short: 'TYŁ', title: 'UJĘCIE 02 // TYŁ', desc: 'Zdjęcie tyłu koszulki z pełną grafiką kolekcji.' },
        { num: '03', short: 'DETAL', title: 'UJĘCIE 03 // DETAL NADRUKU', desc: 'Zbliżenie na strukturę bawełny 280 GSM i sitodruk HD.' },
        { num: '04', short: 'MODEL', title: 'UJĘCIE 04 // FIT NA MODELU', desc: 'Prezentacja kroju boxy oversized na sylwetce (182 cm / rozmiar L).' },
        { num: '05', short: 'METKA', title: 'UJĘCIE 05 // METKA I WYKOŃCZENIE', desc: 'Zbliżenie na tkane metki karkowe oraz gruby ściągacz 2.8 cm.' }
      ],
      in_stock: 'DOSTĘPNY',
      tax_note: 'Zawiera VAT · Wysyłka w 24h',
      pdp_desc:
        'Ciężki T-shirt o kroju boxy z 100% bawełny czesanej o gramaturze 280 GSM. Gruby ściągacz pod szyją, obniżona linia ramion i trwały sitodruk wysokiej gęstości w kolorze #FEED01. Zaprojektowany i uszyty w Polsce.',
      size_label: 'ROZMIAR',
      size_guide_btn: 'TABELA ROZMIARÓW [↗]',
      btn_add_cart: 'DODAJ DO KOSZYKA',
      btn_buy_now: 'KUP TERAZ — PRZEJDŹ DO ZAMÓWIENIA [→]',
      tr_1: 'InPost Paczkomat 24/7',
      tr_2: 'Darmowa dostawa od 350 PLN',
      tr_3: '14 dni na zwrot i wymianę',
      tr_4: 'BLIK / Apple Pay / Przelewy24',
      acc: [
        {
          title: 'MATERIAŁ I WYKONANIE',
          body: '100% bawełna czesana 280 GSM po praniu enzymatycznym. Gruby, trzymający formę ściągacz przy szyi (2.8 cm), podwójne przeszycia oraz trwały sitodruk plastizolowy HD.'
        },
        {
          title: 'ROZMIARÓWKA I KRÓJ',
          body: 'Krój boxy oversized z obniżoną linią ramion. Wybierz swój standardowy rozmiar, aby uzyskać zamierzony luźny efekt. Pełne wymiary w tabeli rozmiarów.'
        },
        {
          title: 'DOSTAWA I ZWROTY',
          body: 'Zamówienia złożone do 14:00 wysyłamy tego samego dnia z magazynu w Warszawie. Masz 14 dni na bezproblemowy zwrot lub darmową wymianę rozmiaru.'
        },
        {
          title: 'PIELĘGNACJA',
          body: 'Prać na lewej stronie w 30°C (program delikatny). Nie suszyć w suszarce bębnowej, prasować na lewej stronie omijając nadruk.'
        }
      ],
      looks: [
        { num: 'LOOK 01', caption: 'SESJA STUDIO // WARSZAWA', tag: 'T-SHIRT DROP 01' },
        { num: 'LOOK 02', caption: '#BALCONYBOY // NOCNY SET', tag: 'T-SHIRT DROP 01' },
        { num: 'LOOK 03', caption: 'DETAL // ARCHITEKTURA', tag: '280 GSM' },
        { num: 'LOOK 04', caption: 'ZAPOWIEDŹ // KOLEJNY DROP', tag: 'WKRÓTCE' }
      ],
      sec3_title: 'KOLEKCJA // WKRÓTCE WIĘCEJ',
      sec3_meta: '01 DOSTĘPNY // 03 W PRZYGOTOWANIU',
      col_live_badge: 'DOSTĘPNY',
      col_live_note: 'Ciężki T-shirt boxy 280 GSM — uszyty w Polsce.',
      col_live_cta: 'WYBIERZ ROZMIAR [↑]',
      col_locked_badge: 'WKRÓTCE WIĘCEJ',
      col_locked: [
        { sku: 'FG-002 // DROP 02', title: 'WKRÓTCE WIĘCEJ', note: 'Kolejna pozycja kolekcji #BALCONYBOY w trakcie produkcji.' },
        { sku: 'FG-003 // DROP 02', title: 'KOLEJNY PRODUKT', note: 'Limitowany nakład — powiadomimy zapisanych przed premierą.' },
        { sku: 'FG-004 // ARCHIVE', title: 'W PRZYGOTOWANIU', note: 'Nowe elementy kapsuły FoGGy zaplanowane na kolejne dropy.' }
      ],
      col_notify_cta: 'POWIADOM MNIE [↓]',
      sec4_title: 'STANDARDY SKLEPU',
      standards: [
        { num: '01', title: 'WYSYŁKA W 24H', desc: 'Każde zamówienie pakujemy w sztywny karton ochronny i nadajemy z Warszawy w ciągu 24 godzin roboczych.' },
        { num: '02', title: 'BEZPIECZNE PŁATNOŚCI', desc: 'Szybkie i szyfrowane płatności BLIK, Apple Pay, Google Pay, karty płatnicze oraz Przelewy24.' },
        { num: '03', title: '14 DNI NA ZWROT', desc: 'Nie trafiłeś z rozmiarem? Bezproblemowy zwrot lub ekspresowa wymiana rozmiaru w ciągu 14 dni.' },
        { num: '04', title: 'POLSKA PRODUKCJA', desc: 'Szyte lokalnie z certyfikowanej bawełny 280 GSM — kontrola jakości na każdym etapie produkcji.' }
      ],
      nl_kicker: 'EARLY ACCESS // KOLEJNE DROPY',
      nl_title: 'DOWIEDZ SIĘ PIERWSZY O NOWYCH PRODUKTACH',
      nl_desc: 'Zostaw adres e-mail — wyślemy powiadomienie przed premierą kolejnych pozycji i odblokujemy kod rabatowy BALCONY10 (-10%).',
      nl_placeholder: 'twoj@email.com',
      nl_btn: 'ZAPISZ SIĘ [→]',
      nl_ok: (email) => `Zapisano (${email}) — kod BALCONY10 (-10%) został aktywowany w zamówieniu.`,
      pol_sizing: 'TABELA ROZMIARÓW',
      pol_shipping: 'DOSTAWA I PŁATNOŚCI',
      pol_returns: 'ZWROTY I REKLAMACJE',
      pol_terms: 'REGULAMIN SKLEPU',
      // Right-Side Order Drawer
      order_title: 'ZAMÓWIENIE',
      order_sub_cart: 'Sprawdź wybrane produkty przed przejściem dalej',
      order_sub_checkout: 'Wypełnij dane dostawy i wybierz płatność',
      order_sub_done: 'Dziękujemy za złożenie zamówienia',
      step_1: '01 // KOSZYK',
      step_2: '02 // DANE I PŁATNOŚĆ',
      ship_unlocked: 'Odblokowano <strong>darmową dostawę</strong>.',
      ship_remaining: (amt) => `Dodaj produkty za <strong>${amt}</strong>, aby otrzymać darmową dostawę.`,
      cart_empty_title: 'Twój koszyk jest obecnie pusty.',
      cart_empty_sub: 'Wybierz rozmiar T-shirtu Driven By Bass Tee, aby rozpocząć zamówienie.',
      cart_empty_btn: 'PRZEJDŹ DO PRODUKTU',
      cart_size_lbl: 'Rozmiar',
      promo_placeholder: 'Kod rabatowy (np. BALCONY10)',
      promo_btn: 'ZASTOSUJ',
      promo_ok: (lbl) => `Zastosowano kod: ${lbl}`,
      promo_err: 'Nieprawidłowy kod rabatowy.',
      sum_products: 'Wartość produktów',
      sum_discount: 'Rabat',
      sum_shipping: 'Dostawa',
      sum_free: '0 PLN (Gratis)',
      sum_free_eur: '0 EUR (Free)',
      sum_total: 'Do zapłaty',
      btn_go_checkout: 'PRZEJDŹ DO DANYCH I PŁATNOŚCI [→]',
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
        { id: 'dpd', title: 'Kurier DPD Door-to-Door (Furgonetka)', sub: 'Dostawa bezpośrednio pod wskazany adres (PL / UE)', costPln: 19 }
      ],
      lbl_locker: 'Kod Paczkomatu',
      ph_locker: 'np. WAW224M',
      lbl_address: 'Ulica, numer, kod pocztowy i miasto',
      ph_address: 'ul. Mokotowska 12/4, 00-561 Warszawa',
      grp_payment: '3. METODA PŁATNOŚCI (PRZELEWY24)',
      payments: [
        { id: 'blik', title: 'BLIK — Przelewy24', sub: 'Natychmiastowe potwierdzenie kodem 6-cyfrowym' },
        { id: 'card', title: 'Apple Pay / Karta — Przelewy24', sub: 'Visa, Mastercard, Apple Pay, Google Pay' },
        { id: 'p24', title: 'Szybki przelew — Przelewy24', sub: 'Przekierowanie do bezpiecznej bramki Przelewy24' }
      ],
      btn_place_order: (tot) => `ZŁÓŻ ZAMÓWIENIE — ${tot}`,
      done_kicker: 'POTWIERDZENIE ZAMÓWIENIA',
      done_thanks: 'Twoje zamówienie zostało przyjęte do realizacji. Potwierdzenie wraz z numerem śledzenia wyślemy na podany adres e-mail.',
      done_recipient: 'Odbiorca',
      done_delivery: 'Dostawa',
      done_payment: 'Płatność',
      done_total: 'Kwota',
      done_close: 'WRÓĆ DO SKLEPU',
      toast_added: (size) => `DODANO DO ZAMÓWIENIA // ROZMIAR ${size}`,
      info: {
        sizing: {
          title: 'TABELA ROZMIARÓW (CM)',
          html: `
            <p>Krój boxy oversized — zalecamy wybór swojego standardowego rozmiaru. Tolerancja pomiaru +/- 1,5 cm.</p>
            <table class="spec-table">
              <thead><tr><th>ROZMIAR</th><th>SZEROKOŚĆ</th><th>DŁUGOŚĆ</th><th>RĘKAW</th></tr></thead>
              <tbody>
                <tr><td>S</td><td>56 cm</td><td>70 cm</td><td>22 cm</td></tr>
                <tr><td>M</td><td>59 cm</td><td>73 cm</td><td>23 cm</td></tr>
                <tr><td>L</td><td>62 cm</td><td>76 cm</td><td>24 cm</td></tr>
                <tr><td>XL</td><td>65 cm</td><td>79 cm</td><td>25 cm</td></tr>
              </tbody>
            </table>
          `
        },
        shipping: {
          title: 'DOSTAWA I PŁATNOŚCI',
          html: `
            <p><strong>Wysyłka 24h:</strong> Zamówienia złożone do godziny 14:00 w dni robocze nadajemy tego samego dnia z magazynu w Warszawie.</p>
            <p><strong>Koszty dostawy:</strong> InPost Paczkomat 24/7 — 15 PLN, Kurier DPD — 19 PLN, Odbiór Warszawa — 0 PLN. Powyżej 350 PLN dostawa jest bezpłatna.</p>
            <p><strong>Płatności:</strong> BLIK, Apple Pay, Google Pay, karty Visa/Mastercard oraz Przelewy24.</p>
          `
        },
        returns: {
          title: 'ZWROTY I REKLAMACJE',
          html: `
            <p>Masz 14 dni kalendarzowych od otrzymania przesyłki na odstąpienie od umowy lub wymianę rozmiaru bez podawania przyczyny.</p>
            <p>Aby zgłosić zwrot lub reklamację, napisz na <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a> podając numer zamówienia.</p>
          `
        },
        terms: {
          title: 'REGULAMIN SKLEPU',
          html: `
            <p>Oficjalny sklep internetowy marki FoGGy. Wszystkie podane ceny są cenami brutto (zawierają podatek VAT).</p>
            <p>Kontakt z obsługą klienta: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a>.</p>
          `
        }
      }
    },

    en: {
      page_title: 'FoGGy // STORE',
      nav_product: 'T-SHIRT',
      nav_lookbook: 'LOOKBOOK',
      nav_collection: 'COLLECTION',
      nav_sizing: 'SIZE GUIDE',
      nav_order: 'ORDER',
      hero_edition: 'OFFICIAL BRAND STORE',
      hero_pill: 'DROP 01 LIVE — 24H DISPATCH',
      hero_sub:
        'Official FoGGy apparel line. Drop 01 opens with a heavyweight 280 GSM boxy T-shirt made in Poland — more #BALCONYBOY pieces coming soon.',
      hero_cta_main: 'SHOP DROP 01 T-SHIRT [↓]',
      hero_cta_sec: 'VIEW COLLECTION [04]',
      hm1_k: 'CURRENT DROP',
      hm2_k: 'DISPATCH',
      hm2_v: '24H FROM WARSAW (PL & EU)',
      hm3_k: 'FREE SHIPPING',
      hm3_v: (amt) => `OVER ${amt}`,
      hm4_k: 'UPCOMING',
      hm4_v: 'MORE COMING SOON // 2026',
      sec1_title: 'DROP 01 // T-SHIRT',
      sec1_meta: '5 GALLERY VIEWS // SELECT SIZE',
      ph_main: 'PHOTO PLACEHOLDER',
      slides: [
        { num: '01', short: 'FRONT', title: 'SHOT 01 // FRONT VIEW', desc: 'Main studio front shot of the T-shirt on dark backdrop.' },
        { num: '02', short: 'BACK', title: 'SHOT 02 // BACK VIEW', desc: 'Back studio view displaying full capsule artwork.' },
        { num: '03', short: 'DETAIL', title: 'SHOT 03 // PRINT DETAIL', desc: 'Close-up of 280 GSM cotton weave and HD screenprint.' },
        { num: '04', short: 'MODEL', title: 'SHOT 04 // ON-MODEL FIT', desc: 'Boxy oversized drape shown on model (182 cm / size L).' },
        { num: '05', short: 'LABEL', title: 'SHOT 05 // NECK LABEL & COLLAR', desc: 'Macro shot of woven neck tag and 2.8 cm thick ribbed collar.' }
      ],
      in_stock: 'IN STOCK',
      tax_note: 'VAT included · Ships within 24h',
      pdp_desc:
        'Heavyweight boxy T-shirt crafted from 100% 280 GSM combed cotton. Thick ribbed collar, dropped shoulders, and durable high-density #FEED01 screenprint. Designed and manufactured in Poland.',
      size_label: 'SIZE',
      size_guide_btn: 'SIZE GUIDE [↗]',
      btn_add_cart: 'ADD TO BAG',
      btn_buy_now: 'BUY NOW — GO TO ORDER [→]',
      tr_1: 'InPost Locker / DPD EU',
      tr_2: 'Free shipping over 350 PLN / 82 EUR',
      tr_3: '14-day returns & exchanges',
      tr_4: 'BLIK / Apple Pay / Card / P24',
      acc: [
        {
          title: 'FABRIC & CONSTRUCTION',
          body: '100% enzyme-washed 280 GSM combed cotton. Heavy 2.8 cm structured ribbed collar, twin-needle stitching, and high-density plastisol screenprint.'
        },
        {
          title: 'FIT & SIZING',
          body: 'Boxy oversized silhouette with dropped shoulders. Take your regular size for the intended relaxed fit. Full measurements in the Size Guide.'
        },
        {
          title: 'SHIPPING & RETURNS',
          body: 'Orders placed before 14:00 CET ship the same business day from Warsaw. Enjoy 14-day hassle-free returns or size exchanges.'
        },
        {
          title: 'GARMENT CARE',
          body: 'Machine wash cold (30°C) inside out on gentle cycle. Do not tumble dry. Iron inside out avoiding printed areas.'
        }
      ],
      looks: [
        { num: 'LOOK 01', caption: 'STUDIO SESSION // WARSAW', tag: 'T-SHIRT DROP 01' },
        { num: 'LOOK 02', caption: '#BALCONYBOY // NIGHT SET', tag: 'T-SHIRT DROP 01' },
        { num: 'LOOK 03', caption: 'DETAIL // ARCHITECTURE', tag: '280 GSM' },
        { num: 'LOOK 04', caption: 'PREVIEW // NEXT DROP', tag: 'COMING SOON' }
      ],
      sec3_title: 'COLLECTION // MORE COMING SOON',
      sec3_meta: '01 AVAILABLE // 03 IN PRODUCTION',
      col_live_badge: 'AVAILABLE',
      col_live_note: 'Heavyweight 280 GSM boxy tee — made in Poland.',
      col_live_cta: 'SELECT SIZE [↑]',
      col_locked_badge: 'COMING SOON',
      col_locked: [
        { sku: 'FG-002 // DROP 02', title: 'MORE COMING SOON', note: 'Next piece in the #BALCONYBOY collection currently in production.' },
        { sku: 'FG-003 // DROP 02', title: 'NEXT PIECE', note: 'Limited batch release — early access list notified first.' },
        { sku: 'FG-004 // ARCHIVE', title: 'IN DEVELOPMENT', note: 'Additional FoGGy capsule pieces scheduled for upcoming drops.' }
      ],
      col_notify_cta: 'NOTIFY ME [↓]',
      sec4_title: 'STORE STANDARDS',
      standards: [
        { num: '01', title: '24H DISPATCH', desc: 'Every order is packed in a rigid protective box and shipped from Warsaw within 24 business hours.' },
        { num: '02', title: 'SECURE PAYMENTS', desc: 'Encrypted instant checkout via BLIK, Apple Pay, Google Pay, Visa/Mastercard, and Przelewy24.' },
        { num: '03', title: '14-DAY RETURNS', desc: 'Need a different size? Smooth 14-day returns or quick size exchanges with zero hassle.' },
        { num: '04', title: 'MADE IN POLAND', desc: 'Locally cut and sewn from certified 280 GSM cotton with strict quality control.' }
      ],
      nl_kicker: 'EARLY ACCESS // UPCOMING DROPS',
      nl_title: 'BE FIRST TO KNOW ABOUT NEW RELEASES',
      nl_desc: 'Leave your email for early access before upcoming pieces drop and instantly unlock promo code BALCONY10 (-10%).',
      nl_placeholder: 'your@email.com',
      nl_btn: 'JOIN LIST [→]',
      nl_ok: (email) => `Subscribed (${email}) — code BALCONY10 (-10%) is now active in your order.`,
      pol_sizing: 'SIZE GUIDE',
      pol_shipping: 'SHIPPING & PAYMENTS',
      pol_returns: 'RETURNS & CLAIMS',
      pol_terms: 'STORE TERMS',
      order_title: 'ORDER',
      order_sub_cart: 'Review your items before proceeding',
      order_sub_checkout: 'Enter delivery details and choose payment',
      order_sub_done: 'Thank you for your order',
      step_1: '01 // BAG',
      step_2: '02 // DELIVERY & PAY',
      ship_unlocked: '<strong>Free shipping</strong> unlocked.',
      ship_remaining: (amt) => `Add <strong>${amt}</strong> more to unlock free shipping.`,
      cart_empty_title: 'Your bag is currently empty.',
      cart_empty_sub: 'Select your size of the Driven By Bass Tee to start an order.',
      cart_empty_btn: 'GO TO PRODUCT',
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
      sum_total: 'Total due',
      btn_go_checkout: 'CONTINUE TO DELIVERY & PAYMENT [→]',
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
      grp_payment: '3. PAYMENT METHOD (PRZELEWY24)',
      payments: [
        { id: 'blik', title: 'BLIK — Przelewy24', sub: 'Instant 6-digit mobile code confirmation' },
        { id: 'card', title: 'Apple Pay / Card — Przelewy24', sub: 'Visa, Mastercard, Apple Pay, Google Pay' },
        { id: 'p24', title: 'Instant Transfer — Przelewy24', sub: 'Redirect to secure Przelewy24 checkout' }
      ],
      btn_place_order: (tot) => `PLACE ORDER — ${tot}`,
      done_kicker: 'ORDER CONFIRMATION',
      done_thanks: 'Your order has been received. Confirmation and tracking details will be sent to your email address.',
      done_recipient: 'Recipient',
      done_delivery: 'Delivery',
      done_payment: 'Payment',
      done_total: 'Total',
      done_close: 'RETURN TO STORE',
      toast_added: (size) => `ADDED TO ORDER // SIZE ${size}`,
      info: {
        sizing: {
          title: 'SIZE GUIDE (CM)',
          html: `
            <p>Boxy oversized fit — choose your regular size for the intended drape. Measurement tolerance +/- 1.5 cm.</p>
            <table class="spec-table">
              <thead><tr><th>SIZE</th><th>CHEST</th><th>LENGTH</th><th>SLEEVE</th></tr></thead>
              <tbody>
                <tr><td>S</td><td>56 cm</td><td>70 cm</td><td>22 cm</td></tr>
                <tr><td>M</td><td>59 cm</td><td>73 cm</td><td>23 cm</td></tr>
                <tr><td>L</td><td>62 cm</td><td>76 cm</td><td>24 cm</td></tr>
                <tr><td>XL</td><td>65 cm</td><td>79 cm</td><td>25 cm</td></tr>
              </tbody>
            </table>
          `
        },
        shipping: {
          title: 'SHIPPING & PAYMENTS',
          html: `
            <p><strong>24h Dispatch:</strong> Orders placed before 14:00 CET on business days ship the same day from Warsaw.</p>
            <p><strong>Rates:</strong> InPost Locker — 15 PLN, DPD Courier — 19 PLN, Warsaw Pickup — Free. Free shipping on orders over 350 PLN / 82 EUR.</p>
            <p><strong>Payments:</strong> BLIK, Apple Pay, Google Pay, Visa/Mastercard, and Przelewy24.</p>
          `
        },
        returns: {
          title: 'RETURNS & CLAIMS',
          html: `
            <p>You have 14 calendar days from delivery to return or exchange your size with no questions asked.</p>
            <p>To initiate a return, email <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a> with your order number.</p>
          `
        },
        terms: {
          title: 'STORE TERMS',
          html: `
            <p>Official online store of FoGGy. All displayed prices include VAT.</p>
            <p>Customer support: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">foggydjcontact@gmail.com</a>.</p>
          `
        }
      }
    }
  };

  // State (Default Polish 'pl')
  const state = {
    lang: localStorage.getItem('foggy_v3_lang') === 'en' ? 'en' : 'pl',
    currency: localStorage.getItem('foggy_v3_currency') === 'EUR' ? 'EUR' : 'PLN',
    slideIdx: 0,
    size: 'L',
    qty: 1,
    cart: safeParse(localStorage.getItem('foggy_v3_cart'), []),
    promo: localStorage.getItem('foggy_v3_promo') || '',
    orderStep: 'cart', // 'cart' | 'checkout' | 'done'
    delivery: 'inpost',
    payment: 'blik',
    form: { name: '', email: '', phone: '', locker: '', address: '' },
    lastOrder: null
  };

  function safeParse(str, fb) {
    try { return str ? JSON.parse(str) : fb; } catch { return fb; }
  }
  function save() {
    localStorage.setItem('foggy_v3_lang', state.lang);
    localStorage.setItem('foggy_v3_currency', state.currency);
    localStorage.setItem('foggy_v3_cart', JSON.stringify(state.cart));
    localStorage.setItem('foggy_v3_promo', state.promo);
  }
  function t() { return I18N[state.lang] || I18N.pl; }
  function fmt(pln) {
    return state.currency === 'EUR' ? `${Math.round(pln / EUR_RATE)} EUR` : `${Math.round(pln)} PLN`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ── Render Product Multi-Photo Placeholder Carousel ─────────────────────
  function renderPdpCarousel() {
    const d = t();
    const track = document.getElementById('pdp-carousel-track');
    track.innerHTML = d.slides
      .map(
        s => `
          <div class="photo-placeholder">
            <span class="ph-index-tag">${s.title}</span>
            <span class="ph-ratio-tag">4:5 // RAW</span>
            <div class="ph-frame-icon">${FOGGY_ICON_SVG}</div>
            <div class="ph-main-label">${d.ph_main}</div>
            <div class="ph-slot-desc">[ ${s.num} // ${s.short} ]</div>
            <p class="ph-meta-sub">${s.desc}</p>
          </div>
        `
      )
      .join('');

    const thumbs = document.getElementById('pdp-carousel-thumbs');
    thumbs.innerHTML = d.slides
      .map(
        (s, idx) => `
          <button type="button" class="thumb-btn${idx === state.slideIdx ? ' active' : ''}" data-slide="${idx}">
            <span class="thumb-num">${s.num}</span>
            <span class="thumb-label">${s.short}</span>
            <span class="thumb-bar"></span>
          </button>
        `
      )
      .join('');

    syncCarouselPosition();
  }

  function syncCarouselPosition() {
    const track = document.getElementById('pdp-carousel-track');
    track.style.transform = `translateX(-${state.slideIdx * 100}%)`;
    document.getElementById('pdp-carousel-counter').innerHTML = `<strong>0${state.slideIdx + 1}</strong> / 05`;
    document.querySelectorAll('#pdp-carousel-thumbs .thumb-btn').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === state.slideIdx);
    });
  }

  // ── Render Lookbook Carousel, Collection Grid, Standards, Accordions ────
  function renderLookbook() {
    const d = t();
    document.getElementById('lookbook-track').innerHTML = d.looks
      .map(
        lk => `
          <article class="look-card">
            <div class="look-card-ph">
              <span class="ph-index-tag">${lk.num}</span>
              <div class="ph-frame-icon">${FOGGY_ICON_SVG}</div>
              <div class="ph-main-label" style="font-size:1rem;">${d.ph_main}</div>
              <div class="ph-slot-desc">${lk.caption}</div>
            </div>
            <div class="look-card-foot">
              <span>${lk.num}</span>
              <span>${lk.tag}</span>
            </div>
          </article>
        `
      )
      .join('');
  }

  function renderCollectionGrid() {
    const d = t();
    const liveCard = `
      <article class="col-card live">
        <div class="col-card-media">
          <span class="col-badge active">${d.col_live_badge}</span>
          <div class="ph-frame-icon">${FOGGY_ICON_SVG}</div>
          <div class="ph-main-label" style="font-size:0.9rem;">${d.ph_main}</div>
          <div class="ph-slot-desc">FG-001 // T-SHIRT</div>
        </div>
        <div class="col-card-body">
          <div class="col-card-sku">FG-001 // DROP 01</div>
          <h3 class="col-card-title">DRIVEN BY BASS TEE</h3>
          <p class="col-card-note">${d.col_live_note}</p>
          <div class="col-card-foot">
            <span class="price">${fmt(TEE_PRICE_PLN)}</span>
            <a href="#product" class="link-underline">${d.col_live_cta}</a>
          </div>
        </div>
      </article>
    `;

    const lockedCards = d.col_locked
      .map(
        item => `
          <article class="col-card locked">
            <div class="col-card-media">
              <span class="col-badge">${d.col_locked_badge}</span>
              <div class="ph-frame-icon">${FOGGY_ICON_SVG}</div>
              <div class="ph-main-label" style="font-size:0.86rem;color:#777;">${d.ph_main}</div>
              <div class="ph-slot-desc" style="color:#555;">[ LOCKED ]</div>
            </div>
            <div class="col-card-body">
              <div class="col-card-sku">${item.sku}</div>
              <h3 class="col-card-title">${item.title}</h3>
              <p class="col-card-note">${item.note}</p>
              <div class="col-card-foot">
                <span style="color:var(--text-muted);font-size:0.74rem;">TBA</span>
                <a href="#notify-box" class="link-underline">${d.col_notify_cta}</a>
              </div>
            </div>
          </article>
        `
      )
      .join('');

    document.getElementById('collection-grid').innerHTML = liveCard + lockedCards;
  }

  function renderStandards() {
    document.getElementById('standards-grid').innerHTML = t().standards
      .map(
        s => `
          <div class="standard-cell">
            <span class="standard-num">${s.num} //</span>
            <h3 class="standard-title">${s.title}</h3>
            <p class="standard-desc">${s.desc}</p>
          </div>
        `
      )
      .join('');
  }

  function renderAccordions() {
    document.getElementById('spec-accordion').innerHTML = t().acc
      .map(
        (a, idx) => `
          <div class="acc-item${idx === 0 ? ' open' : ''}">
            <button type="button" class="acc-trigger" data-acc="${idx}">
              <span>${a.title}</span><span>${idx === 0 ? '−' : '+'}</span>
            </button>
            <div class="acc-body">${a.body}</div>
          </div>
        `
      )
      .join('');
  }

  // ── Cart Calculations & Right-Side Order Drawer ("ZAMÓWIENIE") ──────────
  function getTotals() {
    const d = t();
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const subPln = count * TEE_PRICE_PLN;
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
    titleEl.textContent = d.order_title;

    const freeShipText = state.currency === 'EUR' ? d.sum_free_eur : d.sum_free;

    // Step 1: Cart View inside Right-Side Order Panel
    if (state.orderStep === 'cart') {
      subEl.textContent = d.order_sub_cart;

      if (state.cart.length === 0) {
        bodyEl.innerHTML = `
          <div class="order-empty">
            <div style="font-weight:600;color:#fff;font-size:1rem;">${d.cart_empty_title}</div>
            <div>${d.cart_empty_sub}</div>
            <a href="#product" class="btn-yellow" data-close style="margin-top:8px;">${d.cart_empty_btn}</a>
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

        <div style="display:flex;flex-direction:column;gap:12px;">
          ${state.cart
            .map(
              item => `
                <div class="cart-item-row">
                  <div class="cart-thumb-ph">${d.ph_main}</div>
                  <div class="cart-item-content">
                    <div class="cart-item-top">
                      <span class="cart-item-name">DRIVEN BY BASS TEE</span>
                      <button type="button" class="cart-item-remove" data-remove="${item.size}" aria-label="Usuń">✕</button>
                    </div>
                    <div class="cart-item-variant">${d.cart_size_lbl}: <strong>${item.size}</strong> · 280 GSM</div>
                    <div class="cart-item-bottom">
                      <div class="mini-qty">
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
            .join('')}
        </div>

        <div>
          <form class="promo-row" id="drawer-promo-form">
            <input type="text" id="drawer-promo-input" value="${state.promo}" placeholder="${d.promo_placeholder}">
            <button type="submit">${d.promo_btn}</button>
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
        <button type="button" class="btn-yellow" id="go-to-checkout-btn" style="width:100%;">${d.btn_go_checkout}</button>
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

    // Step 2: Readable Checkout Form on the Right
    if (state.orderStep === 'checkout') {
      subEl.textContent = d.order_sub_checkout;
      if (state.cart.length === 0) {
        state.orderStep = 'cart';
        renderOrderDrawer();
        return;
      }

      bodyEl.innerHTML = `
        <form id="order-checkout-form" style="display:flex;flex-direction:column;gap:26px;">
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
              ${d.deliveries
                .map(opt => {
                  const cost = m.afterDisc >= FREE_SHIPPING_PLN || opt.costPln === 0 ? freeShipText : fmt(opt.costPln);
                  return `
                    <button type="button" class="choice-card${state.delivery === opt.id ? ' selected' : ''}" data-set-del="${opt.id}">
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
                })
                .join('')}
            </div>

            ${
              state.delivery === 'inpost'
                ? `<div class="form-field"><label for="f-dest">${d.lbl_locker}</label><input id="f-dest" required value="${state.form.locker}" placeholder="${d.ph_locker}"></div>`
                : state.delivery === 'dpd'
                  ? `<div class="form-field"><label for="f-dest">${d.lbl_address}</label><input id="f-dest" required value="${state.form.address}" placeholder="${d.ph_address}"></div>`
                  : ''
            }
          </div>

          <div class="order-group">
            <div class="order-group-title">${d.grp_payment}</div>
            <div class="choice-stack">
              ${d.payments
                .map(
                  pay => `
                    <button type="button" class="choice-card${state.payment === pay.id ? ' selected' : ''}" data-set-pay="${pay.id}">
                      <div class="choice-left">
                        <span class="choice-radio"></span>
                        <div>
                          <div class="choice-title">${pay.title}</div>
                          <div class="choice-sub">${pay.sub}</div>
                        </div>
                      </div>
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>
        </form>
      `;

      footEl.innerHTML = `
        <div class="summary-rows">
          <div class="summary-row"><span>${d.sum_products} (${m.count})</span><span>${fmt(m.subPln)}</span></div>
          ${m.discPln > 0 ? `<div class="summary-row"><span>${d.sum_discount} (${state.promo})</span><span style="color:var(--yellow);">−${fmt(m.discPln)}</span></div>` : ''}
          <div class="summary-row"><span>${d.sum_shipping} (${m.delObj.title})</span><span>${m.free ? freeShipText : fmt(m.shipPln)}</span></div>
          <div class="summary-row total"><span>${d.sum_total}</span><span>${fmt(m.grandPln)}</span></div>
        </div>
        <button type="submit" form="order-checkout-form" class="btn-yellow" style="width:100%;">${d.btn_place_order(fmt(m.grandPln))}</button>
        <button type="button" id="back-to-cart-btn" style="font-size:0.82rem;color:var(--text-secondary);text-align:center;padding:4px;">${d.btn_back_cart}</button>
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
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.style.opacity = '0.6';
        }
        const payObj = d.payments.find(p => p.id === state.payment) || d.payments[0];
        const destination = state.delivery === 'inpost' ? state.form.locker : state.form.address;

        try {
          const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              customer: {
                name: state.form.name,
                email: state.form.email,
                phone: state.form.phone
              },
              delivery: {
                method: state.delivery,
                destination
              },
              paymentMethod: state.payment,
              promoCode: state.promo || null,
              items: state.cart
            })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            showToast(data.error || 'BŁĄD SKŁADANIA ZAMÓWIENIA');
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.style.opacity = '1';
            }
            return;
          }

          state.cart = [];
          save();

          // If Przelewy24 returned a live payment URL, redirect immediately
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
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
          }
        }
      });
      return;
    }

    // Step 3: Confirmation Screen inside Right-Side Order Drawer
    subEl.textContent = d.order_sub_done;
    const o = state.lastOrder;
    bodyEl.innerHTML = `
      <div class="order-success-card">
        <div style="font-family:var(--font-tech);font-size:0.74rem;color:var(--yellow);letter-spacing:2px;">${d.done_kicker}</div>
        <div style="font-family:var(--font-display);font-size:1.45rem;color:#fff;">#${o.id}</div>
        <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.65;">${d.done_thanks}</p>
        <div class="summary-rows" style="margin-top:8px;padding-top:14px;border-top:1px solid var(--border);">
          <div class="summary-row"><span>${d.done_recipient}</span><span style="color:#fff;">${o.name} (${o.email})</span></div>
          <div class="summary-row"><span>${d.done_delivery}</span><span style="color:#fff;">${o.delivery}</span></div>
          <div class="summary-row"><span>${d.done_payment}</span><span style="color:#fff;">${o.payment}</span></div>
          <div class="summary-row total"><span>${d.done_total}</span><span>${o.total}</span></div>
        </div>
      </div>
    `;
    footEl.innerHTML = `<button type="button" class="btn-yellow" data-close style="width:100%;">${d.done_close}</button>`;
  }

  // ── Overlay Helpers ─────────────────────────────────────────────────────
  const backdrop = document.getElementById('backdrop');

  function closeAll() {
    document.getElementById('order-drawer').classList.remove('open');
    document.getElementById('info-modal').classList.remove('open');
    backdrop.classList.remove('open');
    document.body.classList.remove('drawer-open');
  }

  function openOrderDrawer(step = 'cart') {
    closeAll();
    state.orderStep = step;
    renderOrderDrawer();
    backdrop.classList.add('open');
    document.body.classList.add('drawer-open');
    document.getElementById('order-drawer').classList.add('open');
  }

  function openInfo(key) {
    const info = t().info[key];
    if (!info) return;
    closeAll();
    document.getElementById('info-modal-title').textContent = info.title;
    document.getElementById('info-modal-body').innerHTML = info.html;
    backdrop.classList.add('open');
    document.body.classList.add('drawer-open');
    document.getElementById('info-modal').classList.add('open');
  }

  function addItem(size, qty, goStep = 'cart') {
    const existing = state.cart.find(i => i.size === size);
    if (existing) existing.qty = Math.min(10, existing.qty + qty);
    else state.cart.push({ size, qty });
    save();
    syncHudCart();
    showToast(t().toast_added(size));
    openOrderDrawer(goStep);
  }

  // ── Apply Language & Currency Across Entire Site ────────────────────────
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

    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === state.lang));
    document.querySelectorAll('[data-currency]').forEach(b => b.classList.toggle('active', b.dataset.currency === state.currency));

    document.getElementById('pdp-price').textContent = fmt(TEE_PRICE_PLN);
    document.getElementById('hero-free-ship').textContent = d.hm3_v(fmt(FREE_SHIPPING_PLN));
    document.getElementById('nl-email').placeholder = d.nl_placeholder;

    renderPdpCarousel();
    renderLookbook();
    renderCollectionGrid();
    renderStandards();
    renderAccordions();
    syncHudCart();
    if (document.getElementById('order-drawer').classList.contains('open')) renderOrderDrawer();
  }

  // ── Matrix Hover Scramble ───────────────────────────────────────────────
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
          iter += 0.65;
        }, 26);
      });
    });
  }

  // ── Custom Cursor System (exact foggy.dj section + snappy behavior) ────
  function initCustomCursor() {
    if (!window.matchMedia('(pointer: fine)').matches || window.innerWidth <= 768) return;
    const cursor = document.getElementById('custom-cursor');
    if (!cursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let isSnapped = false;
    let snappedEl = null;

    function animate() {
      if (!isSnapped || !snappedEl || !document.body.contains(snappedEl)) {
        isSnapped = false;
        snappedEl = null;
        cursorX += (mouseX - cursorX) * 0.22;
        cursorY += (mouseY - cursorY) * 0.22;
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
        cursor.style.width = '20px';
        cursor.style.height = '20px';
      } else {
        const rect = snappedEl.getBoundingClientRect();
        const tx = rect.left + rect.width / 2;
        const ty = rect.top + rect.height / 2;
        cursorX += (tx - cursorX) * 0.38;
        cursorY += (ty - cursorY) * 0.38;
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
        cursor.style.width = `${rect.width + 14}px`;
        cursor.style.height = `${rect.height + 14}px`;
      }
      requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const snapTarget = e.target.closest('a, button, .snappy');
      if (snapTarget && !snapTarget.closest('.order-drawer, .info-modal')) {
        isSnapped = true;
        snappedEl = snapTarget;
        cursor.className = 'custom-cursor cursor-snappy';
      } else {
        isSnapped = false;
        snappedEl = null;
        const section = e.target.closest('section, footer');
        const mode = section && section.dataset.cursor ? section.dataset.cursor : 'cursor-default';
        cursor.className = `custom-cursor ${mode}`;
      }
    });
  }

  // ── Boot & Event Listeners ──────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initMatrix();
    initCustomCursor();
    applyAll();

    // Language & Currency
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

    // Mobile Nav
    const mobBtn = document.getElementById('mobile-menu-btn');
    const mobNav = document.getElementById('mobile-nav');
    mobBtn.addEventListener('click', () => {
      const open = mobNav.classList.toggle('open');
      mobBtn.textContent = open ? '✕' : '☰';
    });
    mobNav.addEventListener('click', e => {
      if (e.target.closest('a, button')) {
        mobNav.classList.remove('open');
        mobBtn.textContent = '☰';
      }
    });

    // PDP Carousel controls (buttons, thumbs, swipe)
    document.getElementById('pdp-prev').addEventListener('click', () => {
      state.slideIdx = (state.slideIdx + 4) % 5;
      syncCarouselPosition();
    });
    document.getElementById('pdp-next').addEventListener('click', () => {
      state.slideIdx = (state.slideIdx + 1) % 5;
      syncCarouselPosition();
    });
    document.getElementById('pdp-carousel-thumbs').addEventListener('click', e => {
      const btn = e.target.closest('[data-slide]');
      if (!btn) return;
      state.slideIdx = Number(btn.dataset.slide);
      syncCarouselPosition();
    });

    let touchStartX = 0;
    const wrap = document.getElementById('pdp-carousel-wrap');
    wrap.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    wrap.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        state.slideIdx = dx < 0 ? (state.slideIdx + 1) % 5 : (state.slideIdx + 4) % 5;
        syncCarouselPosition();
      }
    }, { passive: true });

    // Lookbook Carousel horizontal scroll buttons
    const lbTrack = document.getElementById('lookbook-track');
    document.getElementById('lb-prev').addEventListener('click', () => lbTrack.scrollBy({ left: -420, behavior: 'smooth' }));
    document.getElementById('lb-next').addEventListener('click', () => lbTrack.scrollBy({ left: 420, behavior: 'smooth' }));

    // Size & Quantity
    document.getElementById('size-grid').addEventListener('click', e => {
      const btn = e.target.closest('[data-size]');
      if (!btn) return;
      state.size = btn.dataset.size;
      document.getElementById('selected-size-label').textContent = state.size;
      document.querySelectorAll('.size-btn').forEach(b => b.classList.toggle('active', b === btn));
    });
    document.getElementById('qty-minus').addEventListener('click', () => {
      state.qty = Math.max(1, state.qty - 1);
      document.getElementById('qty-val').textContent = state.qty;
    });
    document.getElementById('qty-plus').addEventListener('click', () => {
      state.qty = Math.min(10, state.qty + 1);
      document.getElementById('qty-val').textContent = state.qty;
    });

    // Purchase Buttons
    document.getElementById('add-to-cart-btn').addEventListener('click', () => addItem(state.size, state.qty, 'cart'));
    document.getElementById('buy-now-btn').addEventListener('click', () => addItem(state.size, state.qty, 'checkout'));
    document.getElementById('open-order-btn').addEventListener('click', () => openOrderDrawer(state.orderStep === 'done' ? 'cart' : 'cart'));

    // Order Drawer step tabs & item qty/remove delegation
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
        state.cart = state.cart.filter(i => i.size !== rem.dataset.remove);
        save();
        renderOrderDrawer();
        return;
      }
      const dBtn = e.target.closest('[data-delta]');
      if (dBtn) {
        const item = state.cart.find(i => i.size === dBtn.dataset.delta);
        if (!item) return;
        item.qty += Number(dBtn.dataset.val);
        if (item.qty <= 0) state.cart = state.cart.filter(i => i.size !== item.size);
        else item.qty = Math.min(10, item.qty);
        save();
        renderOrderDrawer();
      }
    });

    // Accordions
    document.getElementById('spec-accordion').addEventListener('click', e => {
      const tr = e.target.closest('[data-acc]');
      if (!tr) return;
      const item = tr.closest('.acc-item');
      const open = item.classList.toggle('open');
      tr.querySelector('span:last-child').textContent = open ? '−' : '+';
    });

    // Newsletter Early Access
    document.getElementById('nl-form').addEventListener('submit', e => {
      e.preventDefault();
      const input = document.getElementById('nl-email');
      const email = input.value.trim();
      if (!email) return;
      state.promo = 'BALCONY10';
      save();
      document.getElementById('nl-msg').textContent = t().nl_ok(email);
      input.value = '';
    });

    // Global Info Modals & Close
    document.addEventListener('click', e => {
      if (e.target.closest('[data-close]') || e.target === backdrop) {
        closeAll();
        return;
      }
      const infoBtn = e.target.closest('[data-open-info]');
      if (infoBtn) openInfo(infoBtn.dataset.openInfo);
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeAll();
    });
  });
})();
