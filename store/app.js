/* ==========================================================================
   FoGGy // STORE — Single-Drop T-Shirt + Coming Soon + Full PL/EN i18n
   ========================================================================== */

(() => {
  'use strict';

  const EUR_RATE = 4.25;
  const FREE_SHIPPING_PLN = 350;
  const PROMO_CODES = {
    BALCONY10: { percent: 10, label: 'BALCONY10 (-10%)' },
    FOGGYVIP: { percent: 15, label: 'FOGGYVIP (-15%)' }
  };

  // ── Complete Bilingual Dictionary (Default: PL, Switchable: EN) ─────────
  const I18N = {
    pl: {
      page_title: 'FoGGy // STORE — DROP 01: T-SHIRT',
      nav_spotlight: 'DROP 01 TEE',
      nav_catalog: 'KATALOG',
      nav_lookbook: 'LOOKBOOK',
      nav_sizing: 'ROZMIARY',
      nav_mainsite: 'GŁÓWNA STRONA FOGGY.DJ',
      hud_cart: 'KOSZYK',
      hero_telemetry: 'SYS.STORE // <strong>DROP_01 LIVE</strong> // WAW-RAD',
      hero_kicker_right: '01 ITEM LIVE // WIĘCEJ WKRÓTCE',
      hero_title: 'DROP 01: OVERSIZED TEE',
      hero_desc: 'PIERWSZY ELEMENT KOLEKCJI FOGGY: HEAVYWEIGHT T-SHIRT 280 GSM Z GRAFIKĄ SOUNDWAVE #FEED01. KOLEJNE POZYCJE DROP 02 WKRÓTCE.',
      spec_gsm: '280 GSM COTTON',
      spec_ship: 'WYSYŁKA 24H PL/EU',
      spec_more: 'WKRÓTCE WIĘCEJ',
      hero_cta: 'KUP T-SHIRT [↓]',
      badge_status_label: 'STATUS KOLEKCJI',
      badge_status_val: '01 / 03 ODBLOKOWANE',
      badge_promo_label: 'KOD NA START',
      spotlight_rail: 'DROP 01 // FIRST PIECE',
      select_size_label: 'WYBIERZ ROZMIAR',
      size_guide_link: 'TABELA ROZMIARÓW [↗]',
      btn_add_cart: 'DODAJ DO KOSZYKA [+]',
      btn_details: 'SZCZEGÓŁY [↗]',
      btn_fast_checkout: 'SZYBKI ZAKUP — PRZEJDŹ DO KASY [→]',
      catalog_heading: 'KATALOG // DROP 01',
      catalog_live_label: 'DOSTĘPNE',
      catalog_hint: 'KOLEJNE POZYCJE WKRÓTCE',
      tab_all: 'WSZYSTKIE',
      tab_live: 'DOSTĘPNE TERAZ',
      tab_soon: 'WKRÓTCE WIĘCEJ',
      batch_status_bar: 'DROP 01: T-SHIRT LIVE // KOLEJNE POZYCJE W PRZYGOTOWANIU',
      quick_add: 'SZYBKIE DODANIE',
      in_stock: 'DOSTĘPNY',
      lookbook_cities: '11 MIAST // 2023–2026',
      lb1_kicker: '280 GSM COMBED COTTON // DROP 01',
      lb1_title: 'BUILT ON FEELING. DRIVEN BY BASS.',
      lb1_desc: 'PIERWSZY FIZYCZNY ELEMENT BRANDU FOGGY. CIĘŻKI BOXY T-SHIRT 280 GSM Z GEOMETRYCZNYM WYKRESEM FALI DŹWIĘKOWEJ #FEED01, ZAPROJEKTOWANY POD NOCNE SETY #BALCONYBOY I KLUBOWE SYSTEMY.',
      lb1_cta: 'KUP: OVERSIZED TEE [↗]',
      lb2_index: 'CHAPTER <strong>02</strong> // WKRÓTCE WIĘCEJ',
      lb2_kicker: 'INCOMING TRANSMISSION // DROP 02',
      lb2_title: 'KOLEJNE POZYCJE W PRZYGOTOWANIU',
      lb2_desc: 'T-SHIRT TO DOPIERO POCZĄTEK. PRACUJEMY NAD KOLEJNYMI ELEMENTAMI KOLEKCJI #BALCONYBOY — WKRÓTCE POJAWI SIĘ WIĘCEJ PRODUKTÓW W LIMITOWANYCH NAKŁADACH. ZAPISZ SIĘ, ŻEBY DOSTAĆ DOSTĘP PRZED PREMIERĄ.',
      lb2_cta: 'POWIADOM O NOWOŚCIACH [→]',
      notify_kicker: 'PROTOCOL // WKRÓTCE WIĘCEJ',
      notify_title: 'POWIADOMIENIE O KOLEJNYCH PRODUKTACH',
      notify_sub: 'ZAPISZ SIĘ NA LISTĘ OPERACYJNĄ — DAMY CI ZNAĆ 24H PRZED PREMIERĄ KOLEJNYCH ITEMÓW I ODBLOKUJEMY KOD -10% NA T-SHIRT DROP 01.',
      notify_placeholder: 'TWÓJ@EMAIL.COM',
      notify_btn: 'ZAPISZ SIĘ [→]',
      notify_success: (email) => `ZAPISANO (${email}) // ODBLOKOWANO KOD: BALCONY10 (-10%)`,
      footer_top_left: '<strong>#FROMTHEFOGWERISE</strong> // OFICJALNY SKLEP FOGGY',
      footer_channels: '(06) | KANAŁY FOGGY',
      footer_support: 'OBSŁUGA SKLEPU',
      footer_shipping: 'DOSTAWA I PŁATNOŚCI (24H)',
      footer_returns: 'ZWROTY I WYMIANY (14 DNI)',
      footer_sizing: 'TABELA ROZMIARÓW (CM)',
      footer_terms: 'REGULAMIN PLAYTEST',
      footer_contact: 'KONTAKT / BOOKING',
      footer_back: 'POWRÓT NA FOGGY.DJ',
      pdp_zoom_hint: 'KLIKNIJ ZDJĘCIE ABY POWIĘKSZYĆ [⌕]',
      pdp_colorway_label: 'WARIANT',
      pdp_size_label: 'ROZMIAR',
      acc_material: 'SPECYFIKACJA MATERIAŁU',
      acc_shipping: 'DOSTAWA I ZWROTY (14 DNI)',
      acc_care: 'PIELĘGNACJA',
      promo_placeholder: 'KOD RABATOWY (NP. BALCONY10)',
      promo_apply: 'UŻYJ',
      promo_applied: (label) => `AKTYWOWANO KOD: ${label}`,
      promo_invalid: 'NIEZNANY KOD. SPRÓBUJ: BALCONY10',
      cart_products: 'PRODUKTY',
      cart_discount: 'RABAT',
      cart_shipping: 'DOSTAWA (SZAC.)',
      cart_free: '0 PLN (GRATIS)',
      cart_free_eur: '0 EUR (FREE)',
      cart_total: 'RAZEM',
      cart_checkout: 'PRZEJDŹ DO KASY [→]',
      cart_empty_title: 'TWÓJ KOSZYK JEST PUSTY',
      cart_empty_desc: 'DODAJ T-SHIRT Z DROP 01 LUB SKORZYSTAJ Z KODU BALCONY10.',
      cart_empty_btn: 'WRÓĆ DO KATALOGU',
      cart_size_prefix: 'ROZMIAR',
      ship_unlocked: '<strong>ODBLOKOWANO DARMOWĄ DOSTAWĘ [✓]</strong>',
      ship_remaining: (amt) => `BRAKUJE <strong>${amt}</strong> DO DARMOWEJ DOSTAWY.`,
      telemetry_items: (freeStr) => [
        `<strong>DROP 01 LIVE:</strong> T-SHIRT 280 GSM`,
        `<strong>WKRÓTCE WIĘCEJ:</strong> KOLEJNE POZYCJE W PRODUKCJI`,
        `<strong>DARMOWA DOSTAWA</strong> OD ${freeStr} (PL & UE)`,
        `<strong>14 DNI</strong> NA ZWROT LUB WYMIANĘ ROZMIARU`
      ],
      telemetry_copy: '[KOPIUJ]',
      telemetry_copied: '[AKTYWOWANO ✓]',
      cs_slots: [
        {
          sku: 'FG-002 // CLASSIFIED',
          badge: 'WKRÓTCE WIĘCEJ',
          title: 'KOLEJNY ITEM // REDACTED',
          sub: 'W PRZYGOTOWANIU DO DROP 02. LIMITOWANA SERIA #BALCONYBOY.',
          metaLeft: 'SLOT 02 // ZABLOKOWANY',
          metaRight: 'DROP 02',
          cta: 'POWIADOM O PREMIERZE'
        },
        {
          sku: 'FG-003 // CLASSIFIED',
          badge: 'WKRÓTCE WIĘCEJ',
          title: 'WIĘCEJ PRODUKTÓW WKRÓTCE',
          sub: 'ROZWIJAMY KAPSUŁĘ FOGGY. ZAPISZ SIĘ PO WCZEŚNIEJSZY DOSTĘP.',
          metaLeft: 'SLOT 03 // ZABLOKOWANY',
          metaRight: 'TBA 2026',
          cta: 'DOŁĄCZ DO LISTY'
        }
      ],
      spotlight_views: [
        {
          tag: 'WIDOK 01 // FRONT',
          pill: '280 GSM',
          thumbTitle: 'FRONT // PITCH BLACK',
          thumbSub: 'SYLWETKA BOXY',
          imgClass: '',
          desc: 'Ciężki T-shirt o architektonicznym kroju boxy z 100% bawełny organicznej 280 GSM. Gruby ściągacz pod szyją, obniżona linia ramion i precyzyjny nadruk geometrycznej fali dźwiękowej #FEED01.'
        },
        {
          tag: 'WIDOK 02 // DETAL NADRUKU',
          pill: 'HD PRINT',
          thumbTitle: 'DETAL // SOUNDWAVE',
          thumbSub: 'SITODRUK #FEED01',
          imgClass: 'angle-detail',
          desc: 'Wielowarstwowy sitodruk wysokiej gęstości w sygnałowej żółci #FEED01 i czystej bieli. Siatka telemetrii, znaczniki + i fala basowa inspirowane systemem nagłośnieniowym #BALCONYBOY.'
        },
        {
          tag: 'WIDOK 03 // WKRÓTCE WIĘCEJ',
          pill: 'DROP 01 -> 02',
          thumbTitle: 'ARCHIWUM // MONO SPEC',
          thumbSub: 'KOLEJNE POZYCJE TBA',
          imgClass: 'angle-mono',
          desc: 'Driven By Bass Oversized Tee otwiera linię odzieżową FoGGy. Każdy egzemplarz posiada numerowaną metkę batchową. Kolejne pozycje kolekcji zostaną odblokowane w następnym dropie.'
        }
      ],
      tee_short_spec: '280 GSM COMBED COTTON // BOXY SOUNDWAVE',
      tee_specs: [
        { k: 'GRAMATURA', v: '280 GSM COTTON' },
        { k: 'KRÓJ', v: 'BOXY OVERSIZED' },
        { k: 'PRODUKCJA', v: 'USZYTO W POLSCE' }
      ],
      tee_details: {
        material: '100% bawełna czesana 280 GSM (pranie enzymatyczne). Gruby ściągacz przy szyi 2.8 cm, podwójne szwy, sitodruk HD #FEED01 + biel.',
        shipping: 'Wysyłka w 24h z magazynu w Warszawie. InPost Paczkomat 24/7, kurier DPD lub odbiór osobisty. Darmowa dostawa powyżej 350 PLN.',
        care: 'Prać na lewej stronie w 30°C. Nie suszyć bębnowo, prasować omijając nadruk.'
      },
      co_title: 'KASA // PLAYTEST CHECKOUT',
      co_demo_badge: 'TRYB PLAYTEST // DEMO',
      co_steps: ['01 // DOSTAWA', '02 // PŁATNOŚĆ', '03 // POTWIERDZENIE'],
      co_choose_del: (cnt, tot) => `WYBIERZ METODĘ DOSTAWY (${cnt} SZT. // ${tot}):`,
      co_free: 'GRATIS',
      co_deliveries: [
        { id: 'inpost', name: 'INPOST PACZKOMAT 24/7', eta: '24H', costPln: 15 },
        { id: 'dpd', name: 'KURIER DPD DOOR-TO-DOOR', eta: '24H', costPln: 19 },
        { id: 'pickup', name: 'ODBIÓR OSOBISTY WARSZAWA', eta: 'DZIŚ / JUTRO', costPln: 0 }
      ],
      co_payments: [
        { id: 'blik', name: 'BLIK // NATYCHMIASTOWY KOD 6-CYFROWY' },
        { id: 'apple', name: 'APPLE PAY / KARTA PŁATNICZA' },
        { id: 'p24', name: 'PRZELEWY24 // SZYBKI PRZELEW' }
      ],
      co_name: 'IMIĘ I NAZWISKO',
      co_email: 'E-MAIL',
      co_phone: 'TELEFON',
      co_locker: 'KOD PACZKOMATU',
      co_address: 'MIASTO / ADRES',
      co_next_pay: 'DALEJ: WYBÓR PŁATNOŚCI [→]',
      co_to_pay: 'DO ZAPŁATY',
      co_choose_pay: 'WYBIERZ METODĘ PŁATNOŚCI:',
      co_demo_note: 'TRYB PLAYTEST: ZAMÓWIENIE JEST SYMULACJĄ UI/UX — ŻADNA OPŁATA NIE ZOSTANIE POBRANA.',
      co_back: '← WRÓĆ',
      co_order_btn: (tot) => `ZAMAWIAM (${tot}) [✓]`,
      co_confirmed: 'ZAMÓWIENIE POTWIERDZONE // PLAYTEST',
      co_recipient: 'ODBIORCA',
      co_delivery_lbl: 'DOSTAWA',
      co_payment_lbl: 'PŁATNOŚĆ',
      co_amount_lbl: 'KWOTA',
      co_return_store: 'WRÓĆ DO SKLEPU FOGGY [↗]',
      toast_added: (name, size) => `DODANO: ${name} (${size})`,
      toast_promo: (code) => `KOD ${code} (-10%) AKTYWOWANY W KOSZYKU`,
      toast_currency: (cur) => `WALUTA ZMIENIONA NA ${cur}`,
      toast_lang: 'JĘZYK ZMIENIONY NA POLSKI (PL)',
      toast_order: (id) => `ZAMÓWIENIE ${id} POTWIERDZONE`,
      toast_notify: 'ZAPISANO // KOD BALCONY10 AKTYWNY',
      info: {
        sizing: {
          title: 'TABELA ROZMIARÓW // T-SHIRT 280 GSM (CM)',
          html: `
            <p style="font-size:0.75rem;color:var(--text-2);line-height:1.6;">
              KRÓJ BOXY OVERSIZED — ZALECAMY WYBÓR SWOJEGO STANDARDOWEGO ROZMIARU DLA LUŹNEJ SYLWETKI #BALCONYBOY. TOLERANCJA POMIARU +/- 1.5 CM.
            </p>
            <div style="font-size:0.72rem;color:var(--yellow);font-weight:700;margin-top:10px;">DRIVEN BY BASS OVERSIZED TEE — 280 GSM</div>
            <table class="spec-table">
              <thead><tr><th>ROZMIAR</th><th>SZEROKOŚĆ (KLATKA)</th><th>DŁUGOŚĆ CAŁKOWITA</th><th>RĘKAW</th></tr></thead>
              <tbody>
                <tr><td>S</td><td>56 CM</td><td>70 CM</td><td>22 CM</td></tr>
                <tr><td>M</td><td>59 CM</td><td>73 CM</td><td>23 CM</td></tr>
                <tr><td>L</td><td>62 CM</td><td>76 CM</td><td>24 CM</td></tr>
                <tr><td>XL</td><td>65 CM</td><td>79 CM</td><td>25 CM</td></tr>
              </tbody>
            </table>
          `
        },
        shipping: {
          title: 'DOSTAWA I PŁATNOŚCI',
          html: `
            <p style="font-size:0.76rem;color:var(--text-2);line-height:1.7;">
              <strong style="color:var(--yellow);">01 // WYSYŁKA 24H:</strong> ZAMÓWIENIA ZŁOŻONE DO 14:00 WYSYŁAMY TEGO SAMEGO DNIA ROBOCZEGO Z WARSZAWY.<br><br>
              <strong style="color:var(--yellow);">02 // DARMOWA DOSTAWA:</strong> ZAMÓWIENIA POWYŻEJ 350 PLN (85 EUR) WYSYŁAMY GRATIS.<br><br>
              <strong style="color:var(--yellow);">03 // METODY DOSTAWY:</strong> INPOST PACZKOMAT 24/7 (15 PLN), KURIER DPD (19 PLN), WYSYŁKA UE (12 EUR), ODBIÓR OSOBISTY WARSZAWA (0 PLN).<br><br>
              <strong style="color:var(--yellow);">04 // PŁATNOŚCI:</strong> BLIK, APPLE PAY, GOOGLE PAY, VISA / MASTERCARD, PRZELEWY24.
            </p>
          `
        },
        returns: {
          title: 'ZWROTY I WYMIANY (14 DNI)',
          html: `
            <p style="font-size:0.76rem;color:var(--text-2);line-height:1.7;">
              MASZ 14 DNI KALENDARZOWYCH OD ODEBRANIA PACZKI NA ZWROT LUB SZYBKĄ WYMIANĘ ROZMIARU.<br><br>
              T-SHIRT POWINIEN BYĆ NIEUŻYWANY, Z ORYGINALNYMI METKAMI I OPAKOWANIEM.<br><br>
              KONTAKT: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">FOGGYDJCONTACT@GMAIL.COM</a>.
            </p>
          `
        },
        terms: {
          title: 'REGULAMIN // PLAYTEST ENVIRONMENT',
          html: `
            <p style="font-size:0.76rem;color:var(--text-2);line-height:1.7;">
              STRONA <strong style="color:var(--yellow);">PLAYTEST.FOGGY.DJ/STORE</strong> JEST ŚRODOWISKIEM PLAYTEST SKLEPU MARKI FOGGY.<br><br>
              KOSZYK, PRZEŁĄCZNIK JĘZYKÓW PL/EN, WALUT PLN/EUR, KODY RABATOWE I KASA DZIAŁAJĄ W TRYBIE INTERAKTYWNEGO PREVIEW (BEZ POBIERANIA PŁATNOŚCI).<br><br>
              KONTAKT: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">FOGGYDJCONTACT@GMAIL.COM</a>.
            </p>
          `
        }
      }
    },

    en: {
      page_title: 'FoGGy // STORE — DROP 01: T-SHIRT',
      nav_spotlight: 'DROP 01 TEE',
      nav_catalog: 'CATALOG',
      nav_lookbook: 'LOOKBOOK',
      nav_sizing: 'SIZE GUIDE',
      nav_mainsite: 'MAIN SITE FOGGY.DJ',
      hud_cart: 'BAG',
      hero_telemetry: 'SYS.STORE // <strong>DROP_01 LIVE</strong> // WAW-RAD',
      hero_kicker_right: '01 ITEM LIVE // MORE COMING SOON',
      hero_title: 'DROP 01: OVERSIZED TEE',
      hero_desc: 'THE FIRST PIECE OF THE FOGGY CAPSULE: 280 GSM HEAVYWEIGHT BOXY TEE WITH #FEED01 SOUNDWAVE TELEMETRY. MORE DROP 02 PIECES COMING SOON.',
      spec_gsm: '280 GSM COTTON',
      spec_ship: '24H PL / EU DISPATCH',
      spec_more: 'MORE COMING SOON',
      hero_cta: 'SHOP T-SHIRT [↓]',
      badge_status_label: 'CAPSULE STATUS',
      badge_status_val: '01 / 03 UNLOCKED',
      badge_promo_label: 'LAUNCH CODE',
      spotlight_rail: 'DROP 01 // FIRST PIECE',
      select_size_label: 'SELECT SIZE',
      size_guide_link: 'SIZE GUIDE [↗]',
      btn_add_cart: 'ADD TO BAG [+]',
      btn_details: 'FULL DETAILS [↗]',
      btn_fast_checkout: 'EXPRESS CHECKOUT [→]',
      catalog_heading: 'CATALOG // DROP 01',
      catalog_live_label: 'AVAILABLE',
      catalog_hint: 'MORE PIECES UNLOCKING SOON',
      tab_all: 'ALL SLOTS',
      tab_live: 'AVAILABLE NOW',
      tab_soon: 'COMING SOON',
      batch_status_bar: 'DROP 01: T-SHIRT LIVE // NEXT PIECES IN PRODUCTION',
      quick_add: 'QUICK ADD SIZE',
      in_stock: 'IN STOCK',
      lookbook_cities: '11 CITIES // 2023–2026',
      lb1_kicker: '280 GSM COMBED COTTON // DROP 01',
      lb1_title: 'BUILT ON FEELING. DRIVEN BY BASS.',
      lb1_desc: 'THE FIRST PHYSICAL PIECE FROM THE FOGGY BRAND. HEAVYWEIGHT 280 GSM BOXY TEE FEATURING A GEOMETRIC #FEED01 SOUNDWAVE GRID, ENGINEERED FOR LATE-NIGHT #BALCONYBOY SETS AND CLUB SYSTEMS.',
      lb1_cta: 'SHOP: OVERSIZED TEE [↗]',
      lb2_index: 'CHAPTER <strong>02</strong> // MORE COMING SOON',
      lb2_kicker: 'INCOMING TRANSMISSION // DROP 02',
      lb2_title: 'MORE PIECES IN DEVELOPMENT',
      lb2_desc: 'THE T-SHIRT IS ONLY THE BEGINNING. WE ARE BUILDING THE NEXT LIMITED-RUN #BALCONYBOY PIECES. JOIN THE EARLY ACCESS LIST TO UNLOCK DROP 02 24 HOURS BEFORE PUBLIC RELEASE.',
      lb2_cta: 'GET DROP 02 ALERTS [→]',
      notify_kicker: 'PROTOCOL // MORE COMING SOON',
      notify_title: 'EARLY ACCESS FOR UPCOMING DROPS',
      notify_sub: 'JOIN THE OPERATIVE LIST FOR 24H EARLY ACCESS TO UPCOMING PIECES AND INSTANTLY UNLOCK -10% OFF THE DROP 01 T-SHIRT.',
      notify_placeholder: 'YOUR@EMAIL.COM',
      notify_btn: 'JOIN LIST [→]',
      notify_success: (email) => `REGISTERED (${email}) // UNLOCKED CODE: BALCONY10 (-10%)`,
      footer_top_left: '<strong>#FROMTHEFOGWERISE</strong> // OFFICIAL FOGGY STORE',
      footer_channels: '(06) | FOGGY CHANNELS',
      footer_support: 'STORE SUPPORT',
      footer_shipping: 'SHIPPING & PAYMENT (24H)',
      footer_returns: 'RETURNS & EXCHANGES (14 DAYS)',
      footer_sizing: 'SIZE GUIDE (CM)',
      footer_terms: 'PLAYTEST TERMS',
      footer_contact: 'CONTACT / BOOKING',
      footer_back: 'BACK TO FOGGY.DJ',
      pdp_zoom_hint: 'CLICK IMAGE TO ZOOM [⌕]',
      pdp_colorway_label: 'COLORWAY',
      pdp_size_label: 'SIZE',
      acc_material: 'FABRIC & PRINT SPEC',
      acc_shipping: 'SHIPPING & 14-DAY RETURNS',
      acc_care: 'GARMENT CARE',
      promo_placeholder: 'PROMO CODE (E.G. BALCONY10)',
      promo_apply: 'APPLY',
      promo_applied: (label) => `CODE APPLIED: ${label}`,
      promo_invalid: 'UNKNOWN CODE. TRY: BALCONY10',
      cart_products: 'SUBTOTAL',
      cart_discount: 'DISCOUNT',
      cart_shipping: 'EST. SHIPPING',
      cart_free: '0 PLN (FREE)',
      cart_free_eur: '0 EUR (FREE)',
      cart_total: 'TOTAL',
      cart_checkout: 'PROCEED TO CHECKOUT [→]',
      cart_empty_title: 'YOUR BAG IS EMPTY',
      cart_empty_desc: 'ADD THE DROP 01 T-SHIRT OR APPLY CODE BALCONY10.',
      cart_empty_btn: 'BACK TO CATALOG',
      cart_size_prefix: 'SIZE',
      ship_unlocked: '<strong>FREE SHIPPING UNLOCKED [✓]</strong>',
      ship_remaining: (amt) => `ADD <strong>${amt}</strong> MORE FOR FREE SHIPPING.`,
      telemetry_items: (freeStr) => [
        `<strong>DROP 01 LIVE:</strong> 280 GSM OVERSIZED TEE`,
        `<strong>MORE COMING SOON:</strong> DROP 02 IN PRODUCTION`,
        `<strong>FREE SHIPPING</strong> OVER ${freeStr} (PL & EU)`,
        `<strong>14-DAY</strong> HASSLE-FREE RETURNS & EXCHANGES`
      ],
      telemetry_copy: '[COPY]',
      telemetry_copied: '[APPLIED ✓]',
      cs_slots: [
        {
          sku: 'FG-002 // CLASSIFIED',
          badge: 'COMING SOON',
          title: 'NEXT PIECE // REDACTED',
          sub: 'IN PRODUCTION FOR DROP 02. LIMITED #BALCONYBOY RELEASE.',
          metaLeft: 'SLOT 02 // LOCKED',
          metaRight: 'DROP 02',
          cta: 'NOTIFY ON RELEASE'
        },
        {
          sku: 'FG-003 // CLASSIFIED',
          badge: 'COMING SOON',
          title: 'MORE ITEMS COMING SOON',
          sub: 'EXPANDING THE FOGGY CAPSULE. JOIN THE LIST FOR EARLY ACCESS.',
          metaLeft: 'SLOT 03 // LOCKED',
          metaRight: 'TBA 2026',
          cta: 'JOIN EARLY ACCESS'
        }
      ],
      spotlight_views: [
        {
          tag: 'VIEW 01 // FRONT SILHOUETTE',
          pill: '280 GSM',
          thumbTitle: 'FRONT // PITCH BLACK',
          thumbSub: 'BOXY OVERSIZED FIT',
          imgClass: '',
          desc: 'Heavyweight architectural boxy T-shirt crafted from 100% 280 GSM combed cotton. Thick ribbed collar, dropped shoulders, and precision #FEED01 soundwave front artwork.'
        },
        {
          tag: 'VIEW 02 // PRINT DETAIL',
          pill: 'HD PRINT',
          thumbTitle: 'DETAIL // SOUNDWAVE',
          thumbSub: '#FEED01 SCREENPRINT',
          imgClass: 'angle-detail',
          desc: 'Multi-layer high-density plastisol screenprint in signal yellow #FEED01 and stark off-white. Telemetry grid, crosshair registration marks, and bass waveform inspired by #BALCONYBOY rigs.'
        },
        {
          tag: 'VIEW 03 // MORE COMING SOON',
          pill: 'DROP 01 -> 02',
          thumbTitle: 'ARCHIVE // MONO SPEC',
          thumbSub: 'NEXT PIECES TBA',
          imgClass: 'angle-mono',
          desc: 'Driven By Bass Oversized Tee launches the FoGGy apparel line. Each piece carries a serialized batch neck spec. Additional capsule pieces will unlock in the upcoming Drop 02.'
        }
      ],
      tee_short_spec: '280 GSM COMBED COTTON // BOXY SOUNDWAVE',
      tee_specs: [
        { k: 'WEIGHT', v: '280 GSM COTTON' },
        { k: 'FIT', v: 'BOXY OVERSIZED' },
        { k: 'ORIGIN', v: 'MADE IN POLAND' }
      ],
      tee_details: {
        material: '100% combed organic cotton 280 GSM (enzyme-washed). Thick 2.8 cm ribbed collar, twin-needle seams, high-density #FEED01 + white screenprint.',
        shipping: 'Dispatched within 24h from Warsaw, Poland. InPost Locker, DPD courier, or EU tracked shipping. Free shipping over 350 PLN / 82 EUR.',
        care: 'Machine wash cold (30°C) inside out. Do not tumble dry. Do not iron directly over print.'
      },
      co_title: 'CHECKOUT // PLAYTEST',
      co_demo_badge: 'PLAYTEST MODE // DEMO',
      co_steps: ['01 // DELIVERY', '02 // PAYMENT', '03 // CONFIRMED'],
      co_choose_del: (cnt, tot) => `SELECT DELIVERY METHOD (${cnt} PCS // ${tot}):`,
      co_free: 'FREE',
      co_deliveries: [
        { id: 'inpost', name: 'INPOST PARCEL LOCKER 24/7 (PL)', eta: '24H', costPln: 15 },
        { id: 'dpd', name: 'DPD COURIER PL / EU', eta: '24–72H', costPln: 19 },
        { id: 'pickup', name: 'WARSAW LOCAL PICKUP', eta: 'TODAY / TOMORROW', costPln: 0 }
      ],
      co_payments: [
        { id: 'blik', name: 'BLIK // INSTANT 6-DIGIT CODE' },
        { id: 'apple', name: 'APPLE PAY / CREDIT OR DEBIT CARD' },
        { id: 'p24', name: 'PRZELEWY24 / INSTANT BANK TRANSFER' }
      ],
      co_name: 'FULL NAME',
      co_email: 'E-MAIL',
      co_phone: 'PHONE',
      co_locker: 'LOCKER CODE (E.G. WAW224M)',
      co_address: 'CITY / SHIPPING ADDRESS',
      co_next_pay: 'NEXT: PAYMENT METHOD [→]',
      co_to_pay: 'TOTAL DUE',
      co_choose_pay: 'SELECT PAYMENT METHOD:',
      co_demo_note: 'PLAYTEST MODE: THIS CHECKOUT IS AN INTERACTIVE UI/UX PREVIEW — NO CHARGE WILL BE MADE.',
      co_back: '← BACK',
      co_order_btn: (tot) => `PLACE ORDER (${tot}) [✓]`,
      co_confirmed: 'ORDER CONFIRMED // PLAYTEST RECEIPT',
      co_recipient: 'RECIPIENT',
      co_delivery_lbl: 'DELIVERY',
      co_payment_lbl: 'PAYMENT',
      co_amount_lbl: 'TOTAL',
      co_return_store: 'RETURN TO FOGGY STORE [↗]',
      toast_added: (name, size) => `ADDED: ${name} (${size})`,
      toast_promo: (code) => `CODE ${code} (-10%) APPLIED TO BAG`,
      toast_currency: (cur) => `CURRENCY SWITCHED TO ${cur}`,
      toast_lang: 'LANGUAGE SWITCHED TO ENGLISH (EN)',
      toast_order: (id) => `ORDER ${id} CONFIRMED`,
      toast_notify: 'REGISTERED // CODE BALCONY10 ACTIVE',
      info: {
        sizing: {
          title: 'SIZE GUIDE // T-SHIRT 280 GSM (CM)',
          html: `
            <p style="font-size:0.75rem;color:var(--text-2);line-height:1.6;">
              BOXY OVERSIZED SILHOUETTE — TAKE YOUR REGULAR SIZE FOR THE INTENDED #BALCONYBOY DRAPE. MEASUREMENT TOLERANCE +/- 1.5 CM.
            </p>
            <div style="font-size:0.72rem;color:var(--yellow);font-weight:700;margin-top:10px;">DRIVEN BY BASS OVERSIZED TEE — 280 GSM</div>
            <table class="spec-table">
              <thead><tr><th>SIZE</th><th>CHEST WIDTH</th><th>TOTAL LENGTH</th><th>SLEEVE</th></tr></thead>
              <tbody>
                <tr><td>S</td><td>56 CM</td><td>70 CM</td><td>22 CM</td></tr>
                <tr><td>M</td><td>59 CM</td><td>73 CM</td><td>23 CM</td></tr>
                <tr><td>L</td><td>62 CM</td><td>76 CM</td><td>24 CM</td></tr>
                <tr><td>XL</td><td>65 CM</td><td>79 CM</td><td>25 CM</td></tr>
              </tbody>
            </table>
          `
        },
        shipping: {
          title: 'SHIPPING & PAYMENTS',
          html: `
            <p style="font-size:0.76rem;color:var(--text-2);line-height:1.7;">
              <strong style="color:var(--yellow);">01 // 24H DISPATCH:</strong> ORDERS PLACED BEFORE 14:00 CET SHIP THE SAME BUSINESS DAY FROM WARSAW.<br><br>
              <strong style="color:var(--yellow);">02 // FREE SHIPPING:</strong> FREE SHIPPING ON ALL ORDERS ABOVE 350 PLN (82 EUR).<br><br>
              <strong style="color:var(--yellow);">03 // CARRIERS:</strong> INPOST LOCKER 24/7 (PL), DPD COURIER (PL &amp; EU), WARSAW LOCAL PICKUP.<br><br>
              <strong style="color:var(--yellow);">04 // PAYMENTS:</strong> BLIK, APPLE PAY, GOOGLE PAY, VISA / MASTERCARD, PRZELEWY24.
            </p>
          `
        },
        returns: {
          title: 'RETURNS & EXCHANGES (14 DAYS)',
          html: `
            <p style="font-size:0.76rem;color:var(--text-2);line-height:1.7;">
              YOU HAVE 14 CALENDAR DAYS FROM DELIVERY TO RETURN OR EXCHANGE YOUR SIZE.<br><br>
              GARMENTS MUST BE UNWORN WITH ORIGINAL TAGS AND PACKAGING.<br><br>
              SUPPORT: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">FOGGYDJCONTACT@GMAIL.COM</a>.
            </p>
          `
        },
        terms: {
          title: 'TERMS // PLAYTEST ENVIRONMENT',
          html: `
            <p style="font-size:0.76rem;color:var(--text-2);line-height:1.7;">
              <strong style="color:var(--yellow);">PLAYTEST.FOGGY.DJ/STORE</strong> IS THE OFFICIAL PLAYTEST PREVIEW FOR THE FOGGY STORE.<br><br>
              ALL STOREFRONT INTERACTIONS (PL/EN LANGUAGE SWITCH, PLN/EUR CURRENCY, CART, PROMO CODES, AND CHECKOUT) ARE FULLY INTERACTIVE DEMO FLOWS — NO REAL PAYMENT IS PROCESSED.<br><br>
              DIRECT CONTACT: <a href="mailto:foggydjcontact@gmail.com" style="color:var(--yellow);text-decoration:underline;">FOGGYDJCONTACT@GMAIL.COM</a>.
            </p>
          `
        }
      }
    }
  };

  // ── Single Active Product: The FoGGy T-Shirt ────────────────────────────
  const TEE_PRODUCT = {
    id: 'FG-001',
    name: 'DRIVEN BY BASS OVERSIZED TEE',
    category: 'APPAREL',
    pricePln: 179,
    badge: '280 GSM // DROP 01',
    img: '/assets/products/prod-tee.jpg',
    colorways: [
      { name: 'PITCH BLACK', hex: '#101010' },
      { name: 'ACID YELLOW', hex: '#feed01' }
    ],
    sizes: [
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: true }
    ]
  };

  // ── Persistent State (Default Language: Polish 'pl') ────────────────────
  const state = {
    lang: localStorage.getItem('foggy_lang') === 'en' ? 'en' : 'pl',
    currency: localStorage.getItem('foggy_currency') || 'PLN',
    cart: safeParse(localStorage.getItem('foggy_cart'), []).filter(i => i.productId === 'FG-001'),
    promoCode: localStorage.getItem('foggy_promo') || '',
    filter: 'ALL',
    spotlightIdx: 0,
    spotlightSize: 'L',
    cardColorIdx: 0,
    pdp: {
      colorIndex: 0,
      size: 'L',
      qty: 1
    },
    checkout: {
      step: 1,
      delivery: 'inpost',
      payment: 'blik',
      form: { name: '', email: '', phone: '', address: '', locker: 'WAW224M' },
      orderId: null
    }
  };

  function t() {
    return I18N[state.lang] || I18N.pl;
  }

  function safeParse(str, fallback) {
    try { return str ? JSON.parse(str) : fallback; } catch { return fallback; }
  }

  function saveState() {
    localStorage.setItem('foggy_lang', state.lang);
    localStorage.setItem('foggy_currency', state.currency);
    localStorage.setItem('foggy_cart', JSON.stringify(state.cart));
    localStorage.setItem('foggy_promo', state.promoCode);
  }

  function formatPrice(pln) {
    if (state.currency === 'EUR') {
      return `${Math.round(pln / EUR_RATE)} EUR`;
    }
    return `${Math.round(pln)} PLN`;
  }

  // ── Apply Static Translations Across DOM ────────────────────────────────
  function applyTranslations() {
    const dict = t();
    document.documentElement.lang = state.lang;
    document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] && typeof dict[key] === 'string') {
        el.textContent = dict[key];
        if (el.classList.contains('matrix-text')) {
          el.dataset.value = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (dict[key] && typeof dict[key] === 'string') {
        el.innerHTML = dict[key];
      }
    });

    const notifyEmail = document.getElementById('notify-email');
    if (notifyEmail) notifyEmail.placeholder = dict.notify_placeholder;
    const promoInput = document.getElementById('promo-input');
    if (promoInput) promoInput.placeholder = dict.promo_placeholder;

    // Re-render all dynamic views in active language
    renderSpotlight();
    renderCatalog();
    renderCart();
    if (document.getElementById('pdp-modal').classList.contains('open')) renderPdp();
    if (document.getElementById('checkout-modal').classList.contains('open')) renderCheckout();
  }

  // ── Preloader & Matrix Scramble ─────────────────────────────────────────
  const matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const txt = document.getElementById('preloader-text');
    if (!preloader) return;
    const finalText = 'SYS.STORE // ACCESS_GRANTED';
    let ticks = 0;
    const iv = setInterval(() => {
      ticks++;
      txt.textContent = finalText
        .split('')
        .map((c, idx) => (idx < ticks * 2 || c === ' ' ? c : matrixChars[Math.floor(Math.random() * matrixChars.length)]))
        .join('');
      if (ticks > 14) {
        clearInterval(iv);
        txt.textContent = finalText;
      }
    }, 32);
    setTimeout(() => {
      clearInterval(iv);
      preloader.classList.add('hidden');
    }, 580);
  }

  function bindMatrixScramble() {
    document.querySelectorAll('.matrix-text').forEach(el => {
      el.addEventListener('mouseenter', () => {
        const orig = el.dataset.value || el.textContent;
        let iter = 0;
        clearInterval(el._matrixIv);
        el._matrixIv = setInterval(() => {
          el.textContent = orig
            .split('')
            .map((ch, i) => (i < iter || ch === ' ' ? orig[i] : matrixChars[Math.floor(Math.random() * matrixChars.length)]))
            .join('');
          if (iter >= orig.length) {
            clearInterval(el._matrixIv);
            el.textContent = orig;
          }
          iter += 0.65;
        }, 26);
      });
    });
  }

  // ── Toast Notification ──────────────────────────────────────────────────
  function showToast(message) {
    const stack = document.getElementById('toast-stack');
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.innerHTML = `<span class="status-dot"></span><span>${message}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.2s, transform 0.2s';
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  // ── Flagship T-Shirt Spotlight (3 Interactive Views) ────────────────────
  function renderSpotlight() {
    const dict = t();
    const views = dict.spotlight_views;
    const view = views[state.spotlightIdx] || views[0];

    const imgEl = document.getElementById('capsule-img');
    imgEl.src = TEE_PRODUCT.img;
    imgEl.alt = TEE_PRODUCT.name;
    imgEl.className = view.imgClass || '';

    document.getElementById('capsule-badge').textContent = view.pill;
    document.getElementById('capsule-sku-pill').textContent = TEE_PRODUCT.id;
    document.getElementById('capsule-category').textContent = view.tag;
    document.getElementById('capsule-title').textContent = TEE_PRODUCT.name;
    document.getElementById('capsule-title').dataset.value = TEE_PRODUCT.name;
    document.getElementById('capsule-price').textContent = formatPrice(TEE_PRODUCT.pricePln);
    document.getElementById('capsule-stock-text').textContent = dict.in_stock;
    document.getElementById('capsule-desc').textContent = view.desc;
    document.getElementById('capsule-counter').innerHTML = `<strong>0${state.spotlightIdx + 1}</strong> / 0${views.length}`;

    document.getElementById('capsule-specs').innerHTML = dict.tee_specs
      .map(s => `<div class="capsule-spec-box"><span class="k">${s.k}</span><span class="v">${s.v}</span></div>`)
      .join('');

    document.getElementById('spotlight-size-label').textContent = state.spotlightSize;
    document.getElementById('spotlight-sizes').innerHTML = TEE_PRODUCT.sizes
      .map(
        s => `<button type="button" class="size-btn${s.label === state.spotlightSize ? ' active' : ''}" data-spot-size="${s.label}">${s.label}</button>`
      )
      .join('');

    document.getElementById('capsule-segments').innerHTML = views
      .map((_, idx) => `<button type="button" class="capsule-seg${idx === state.spotlightIdx ? ' active' : ''}" data-capsule-idx="${idx}" aria-label="View ${idx + 1}"></button>`)
      .join('');

    const stripEl = document.getElementById('capsule-strip');
    stripEl.style.gridTemplateColumns = 'repeat(3, 1fr)';
    stripEl.innerHTML = views
      .map(
        (v, idx) => `
          <button type="button" class="capsule-thumb-card${idx === state.spotlightIdx ? ' active' : ''}" data-capsule-idx="${idx}">
            <div class="capsule-thumb-top">
              <img class="capsule-thumb-img ${v.imgClass}" src="${TEE_PRODUCT.img}" alt="${v.thumbTitle}">
              <div class="capsule-thumb-meta">
                <span class="capsule-cat-pill">${v.pill}</span>
                <span class="capsule-thumb-name">${v.thumbTitle}</span>
                <span class="capsule-thumb-price">${v.thumbSub}</span>
              </div>
            </div>
            <div class="capsule-thumb-bar"></div>
          </button>
        `
      )
      .join('');

    document.getElementById('capsule-quick-add').onclick = () => {
      addToCart(TEE_PRODUCT.id, TEE_PRODUCT.colorways[state.cardColorIdx].name, state.spotlightSize, 1, true);
    };
    document.getElementById('capsule-view-details').onclick = () => openPdp();
  }

  function bindSpotlightControls() {
    document.getElementById('capsule-prev').addEventListener('click', () => {
      state.spotlightIdx = (state.spotlightIdx - 1 + 3) % 3;
      renderSpotlight();
    });
    document.getElementById('capsule-next').addEventListener('click', () => {
      state.spotlightIdx = (state.spotlightIdx + 1) % 3;
      renderSpotlight();
    });
    document.getElementById('capsule').addEventListener('click', e => {
      const idxBtn = e.target.closest('[data-capsule-idx]');
      if (idxBtn) {
        state.spotlightIdx = Number(idxBtn.dataset.capsuleIdx);
        renderSpotlight();
        return;
      }
      const sizeBtn = e.target.closest('[data-spot-size]');
      if (sizeBtn) {
        state.spotlightSize = sizeBtn.dataset.spotSize;
        renderSpotlight();
      }
    });
  }

  // ── Catalog Grid: Only T-Shirt + Coming Soon Placeholders + Telemetry ───
  const FOGGY_EMBLEM_SVG = `<svg class="cs-emblem" viewBox="0 0 546 381" aria-hidden="true"><path d="M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z"/></svg>`;

  function buildTeeCardHtml() {
    const dict = t();
    const p = TEE_PRODUCT;
    const activeColor = p.colorways[state.cardColorIdx] || p.colorways[0];

    const quickSizes = p.sizes
      .map(s => `<button type="button" class="quick-size-btn" data-quick-add="${p.id}" data-size="${s.label}">${s.label}</button>`)
      .join('');

    const swatches = p.colorways
      .map(
        (c, idx) => `
          <button type="button" class="swatch-btn${idx === state.cardColorIdx ? ' active' : ''}" data-card-swatch="${idx}" title="${c.name}" aria-label="${c.name}">
            <span class="swatch-fill" style="background:${c.hex};"></span>
          </button>
        `
      )
      .join('');

    return `
      <article class="product-card" data-product-card="${p.id}">
        <div class="product-media" data-open-product="${p.id}">
          <div class="product-badges">
            <span class="prod-badge accent">${p.badge}</span>
          </div>
          <button type="button" class="quick-view-reticle" data-open-product="${p.id}" aria-label="${p.name}">[+]</button>
          <img src="${p.img}" alt="${p.name}">
          <div class="quick-add-strip" onclick="event.stopPropagation()">
            <div class="quick-add-label">
              <span>${dict.quick_add}</span>
              <span>[+]</span>
            </div>
            <div class="quick-size-row">${quickSizes}</div>
          </div>
        </div>
        <div class="product-body">
          <div class="product-meta-top">
            <span>${p.id} // ${p.category}</span>
            <span class="stock-inline"><span class="status-dot"></span>${dict.in_stock}</span>
          </div>
          <h3 class="product-name" data-open-product="${p.id}">${p.name}</h3>
          <div class="product-sub">${dict.tee_short_spec}</div>
          <div class="product-footer">
            <div class="swatch-row">
              ${swatches}
              <span class="swatch-name-mini">${activeColor.name}</span>
            </div>
            <div class="product-price">${formatPrice(p.pricePln)}</div>
          </div>
        </div>
      </article>
    `;
  }

  function buildComingSoonCardHtml(slot) {
    return `
      <article class="coming-soon-card">
        <div class="cs-viewport">
          <span class="cs-lock-tag">[ ${slot.badge} ]</span>
          <span class="cs-slot-num">${slot.metaRight}</span>
          ${FOGGY_EMBLEM_SVG}
          <div class="cs-redacted-title">${slot.title}</div>
          <div class="cs-redacted-bar" aria-hidden="true"></div>
          <p class="cs-sub">${slot.sub}</p>
        </div>
        <div class="cs-body">
          <div class="product-meta-top">
            <span>${slot.sku}</span>
            <span>${slot.metaLeft}</span>
          </div>
          <button type="button" class="cs-notify-btn" data-jump-notify>
            <span>${slot.cta}</span>
            <span>[→]</span>
          </button>
        </div>
      </article>
    `;
  }

  function buildTelemetryCellHtml() {
    const dict = t();
    const lines = dict.telemetry_items(formatPrice(FREE_SHIPPING_PLN));
    const isApplied = state.promoCode === 'BALCONY10';
    return `
      <aside class="telemetry-cell corner-frame" aria-label="Drop 01 Manifest">
        <div class="corner tl"></div><div class="corner tr"></div>
        <div class="corner bl"></div><div class="corner br"></div>
        <div class="telemetry-cell-head">
          <span>BATCH MANIFEST // SN-FG26</span>
          <span class="crosshair"></span>
        </div>
        <div class="telemetry-cell-body">
          <ul class="telemetry-manifest-list">
            ${lines.map(l => `<li>${l}</li>`).join('')}
          </ul>
          <div class="telemetry-codes-col" aria-hidden="true">
            <span class="hi">FG-001 ●</span>
            <span>FG-002 ○</span>
            <span>FG-003 ○</span>
            <span>DROP_02</span>
          </div>
        </div>
        <button type="button" class="promo-copy-box" data-copy-promo="BALCONY10">
          <span class="code">BALCONY10 (-10%)</span>
          <span class="hint">${isApplied ? dict.telemetry_copied : dict.telemetry_copy}</span>
        </button>
      </aside>
    `;
  }

  function renderCatalog() {
    const dict = t();
    const grid = document.getElementById('catalog-grid');
    const blocks = [];

    if (state.filter === 'ALL') {
      blocks.push(buildTeeCardHtml());
      blocks.push(buildComingSoonCardHtml(dict.cs_slots[0]));
      blocks.push(buildTelemetryCellHtml());
      blocks.push(buildComingSoonCardHtml(dict.cs_slots[1]));
    } else if (state.filter === 'LIVE') {
      blocks.push(buildTeeCardHtml());
      blocks.push(buildTelemetryCellHtml());
    } else if (state.filter === 'SOON') {
      blocks.push(buildComingSoonCardHtml(dict.cs_slots[0]));
      blocks.push(buildComingSoonCardHtml(dict.cs_slots[1]));
      blocks.push(buildTelemetryCellHtml());
    }

    grid.innerHTML = blocks.join('');
  }

  function bindCatalogEvents() {
    document.getElementById('filter-tabs').addEventListener('click', e => {
      const tab = e.target.closest('.filter-tab');
      if (!tab) return;
      state.filter = tab.dataset.cat;
      document.querySelectorAll('.filter-tab').forEach(tb => tb.classList.toggle('active', tb === tab));
      renderCatalog();
    });

    document.getElementById('catalog-grid').addEventListener('click', e => {
      const copyBtn = e.target.closest('[data-copy-promo]');
      if (copyBtn) {
        const code = copyBtn.dataset.copyPromo;
        navigator.clipboard?.writeText(code).catch(() => {});
        state.promoCode = code;
        saveState();
        renderCart();
        renderCatalog();
        showToast(t().toast_promo(code));
        return;
      }

      const notifyJump = e.target.closest('[data-jump-notify]');
      if (notifyJump) {
        const sec = document.getElementById('notify-section');
        sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => document.getElementById('notify-email')?.focus(), 420);
        return;
      }

      const swatch = e.target.closest('[data-card-swatch]');
      if (swatch) {
        e.stopPropagation();
        state.cardColorIdx = Number(swatch.dataset.cardSwatch);
        renderCatalog();
        return;
      }

      const quickBtn = e.target.closest('[data-quick-add]');
      if (quickBtn) {
        e.stopPropagation();
        const colorName = (TEE_PRODUCT.colorways[state.cardColorIdx] || TEE_PRODUCT.colorways[0]).name;
        addToCart(TEE_PRODUCT.id, colorName, quickBtn.dataset.size, 1, false);
        return;
      }

      const openTrigger = e.target.closest('[data-open-product]');
      if (openTrigger) {
        openPdp();
      }
    });
  }

  // ── Overlays & Product Detail Modal (PDP) ───────────────────────────────
  const backdrop = document.getElementById('overlay-backdrop');

  function closeAllOverlays() {
    document.querySelectorAll('.pdp-modal, .cart-drawer, .hardware-modal').forEach(el => el.classList.remove('open'));
    backdrop.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  function openBackdrop() {
    backdrop.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function openPdp() {
    closeAllOverlays();
    state.pdp.colorIndex = state.cardColorIdx;
    state.pdp.qty = 1;
    renderPdp();
    openBackdrop();
    document.getElementById('pdp-modal').classList.add('open');
  }

  function renderPdp() {
    const dict = t();
    const p = TEE_PRODUCT;
    const stage = document.getElementById('pdp-img-stage');
    stage.classList.remove('zoomed');
    document.getElementById('pdp-img').src = p.img;
    document.getElementById('pdp-img').alt = p.name;
    document.getElementById('pdp-serial').textContent = `SN-${p.id}-2026 // DROP 01`;
    document.getElementById('pdp-sku').textContent = `${p.id} // ${p.category} // DROP 01`;
    document.getElementById('pdp-title').textContent = p.name;
    document.getElementById('pdp-price').textContent = formatPrice(p.pricePln);
    document.getElementById('pdp-stock-text').textContent = dict.in_stock;
    document.getElementById('pdp-desc').textContent = dict.spotlight_views[0].desc;

    const activeColor = p.colorways[state.pdp.colorIndex] || p.colorways[0];
    document.getElementById('pdp-color-label').textContent = activeColor.name;
    document.getElementById('pdp-colorways').innerHTML = p.colorways
      .map(
        (c, idx) => `
          <button type="button" class="colorway-pill${idx === state.pdp.colorIndex ? ' active' : ''}" data-pdp-color="${idx}">
            <span class="colorway-dot" style="background:${c.hex};"></span>
            <span>${c.name}</span>
          </button>
        `
      )
      .join('');

    document.getElementById('pdp-size-label').textContent = state.pdp.size;
    document.getElementById('pdp-sizes').innerHTML = p.sizes
      .map(s => `<button type="button" class="size-btn${s.label === state.pdp.size ? ' active' : ''}" data-pdp-size="${s.label}">${s.label}</button>`)
      .join('');

    document.getElementById('pdp-qty-val').textContent = state.pdp.qty;

    document.getElementById('pdp-accordion').innerHTML = [
      { title: dict.acc_material, body: dict.tee_details.material, open: true },
      { title: dict.acc_shipping, body: dict.tee_details.shipping, open: false },
      { title: dict.acc_care, body: dict.tee_details.care, open: false }
    ]
      .map(
        (acc, idx) => `
          <div class="pdp-acc-item${acc.open ? ' open' : ''}">
            <button type="button" class="pdp-acc-trigger" data-acc-toggle="${idx}">
              <span>${acc.title}</span><span>${acc.open ? '[−]' : '[+]'}</span>
            </button>
            <div class="pdp-acc-body">${acc.body}</div>
          </div>
        `
      )
      .join('');
  }

  function bindPdpEvents() {
    document.getElementById('pdp-img-stage').addEventListener('click', e => {
      e.currentTarget.classList.toggle('zoomed');
    });

    document.getElementById('pdp-modal').addEventListener('click', e => {
      const colorBtn = e.target.closest('[data-pdp-color]');
      if (colorBtn) {
        state.pdp.colorIndex = Number(colorBtn.dataset.pdpColor);
        renderPdp();
        return;
      }
      const sizeBtn = e.target.closest('[data-pdp-size]');
      if (sizeBtn) {
        state.pdp.size = sizeBtn.dataset.pdpSize;
        renderPdp();
        return;
      }
      const accBtn = e.target.closest('[data-acc-toggle]');
      if (accBtn) {
        const item = accBtn.closest('.pdp-acc-item');
        const isOpen = item.classList.toggle('open');
        accBtn.querySelector('span:last-child').textContent = isOpen ? '[−]' : '[+]';
      }
    });

    document.getElementById('pdp-qty-minus').addEventListener('click', () => {
      state.pdp.qty = Math.max(1, state.pdp.qty - 1);
      document.getElementById('pdp-qty-val').textContent = state.pdp.qty;
    });
    document.getElementById('pdp-qty-plus').addEventListener('click', () => {
      state.pdp.qty = Math.min(10, state.pdp.qty + 1);
      document.getElementById('pdp-qty-val').textContent = state.pdp.qty;
    });

    document.getElementById('pdp-add-btn').addEventListener('click', () => {
      const color = (TEE_PRODUCT.colorways[state.pdp.colorIndex] || TEE_PRODUCT.colorways[0]).name;
      addToCart(TEE_PRODUCT.id, color, state.pdp.size, state.pdp.qty, true);
    });

    document.getElementById('pdp-buy-now-btn').addEventListener('click', () => {
      const color = (TEE_PRODUCT.colorways[state.pdp.colorIndex] || TEE_PRODUCT.colorways[0]).name;
      addToCart(TEE_PRODUCT.id, color, state.pdp.size, state.pdp.qty, false);
      openCheckout();
    });
  }

  // ── Cart & Drawer ───────────────────────────────────────────────────────
  function addToCart(productId, color, size, qty = 1, openDrawerAfter = false) {
    const key = `${productId}__${color}__${size}`;
    const existing = state.cart.find(item => item.key === key);
    if (existing) existing.qty = Math.min(10, existing.qty + qty);
    else state.cart.push({ key, productId, color, size, qty });
    saveState();
    renderCart();

    const hudBtn = document.getElementById('open-cart-btn');
    hudBtn.classList.remove('pulse');
    void hudBtn.offsetWidth;
    hudBtn.classList.add('pulse');

    showToast(t().toast_added(TEE_PRODUCT.name, size));
    if (openDrawerAfter) openCart();
  }

  function getCartMetrics() {
    let subtotalPln = 0;
    let totalCount = 0;
    state.cart.forEach(item => {
      subtotalPln += TEE_PRODUCT.pricePln * item.qty;
      totalCount += item.qty;
    });
    const promo = PROMO_CODES[state.promoCode];
    const discountPln = promo ? Math.round((subtotalPln * promo.percent) / 100) : 0;
    const afterDiscount = Math.max(0, subtotalPln - discountPln);
    const freeShipping = afterDiscount >= FREE_SHIPPING_PLN || afterDiscount === 0;
    const shippingPln = afterDiscount === 0 ? 0 : freeShipping ? 0 : 15;
    const grandPln = afterDiscount + shippingPln;
    return { subtotalPln, totalCount, promo, discountPln, afterDiscount, freeShipping, shippingPln, grandPln };
  }

  function renderCart() {
    const dict = t();
    const m = getCartMetrics();

    document.getElementById('hud-cart-badge').textContent = String(m.totalCount).padStart(2, '0');
    document.getElementById('hud-cart-total').textContent = formatPrice(m.grandPln);
    document.getElementById('cart-head-title').textContent = `${dict.hud_cart} [${String(m.totalCount).padStart(2, '0')}]`;

    const progressEl = document.getElementById('shipping-progress-text');
    const barEl = document.getElementById('shipping-bar-fill');
    if (m.afterDiscount >= FREE_SHIPPING_PLN) {
      progressEl.innerHTML = dict.ship_unlocked;
      barEl.style.width = '100%';
    } else {
      const remaining = Math.max(0, FREE_SHIPPING_PLN - m.afterDiscount);
      const pct = Math.min(100, Math.round((m.afterDiscount / FREE_SHIPPING_PLN) * 100));
      progressEl.innerHTML = dict.ship_remaining(formatPrice(remaining));
      barEl.style.width = `${pct}%`;
    }

    const itemsWrap = document.getElementById('cart-items');
    if (state.cart.length === 0) {
      itemsWrap.innerHTML = `
        <div class="cart-empty">
          <span class="crosshair"></span>
          <div>${dict.cart_empty_title}</div>
          <p style="font-size:0.7rem;max-width:28ch;">${dict.cart_empty_desc}</p>
          <button type="button" class="btn-outline" data-close-all>${dict.cart_empty_btn}</button>
        </div>
      `;
    } else {
      itemsWrap.innerHTML = state.cart
        .map(
          item => `
            <div class="cart-item">
              <img class="cart-item-img" src="${TEE_PRODUCT.img}" alt="${TEE_PRODUCT.name}">
              <div class="cart-item-info">
                <div class="cart-item-top">
                  <div class="cart-item-name">${TEE_PRODUCT.name}</div>
                  <button type="button" class="cart-remove-btn" data-cart-remove="${item.key}" aria-label="Remove">[✕]</button>
                </div>
                <div class="cart-item-variant">${item.color} // ${dict.cart_size_prefix}: ${item.size}</div>
                <div class="cart-item-bottom">
                  <div class="cart-qty-mini">
                    <button type="button" data-cart-delta="${item.key}" data-delta="-1" aria-label="Minus">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-cart-delta="${item.key}" data-delta="1" aria-label="Plus">+</button>
                  </div>
                  <div class="cart-item-price">${formatPrice(TEE_PRODUCT.pricePln * item.qty)}</div>
                </div>
              </div>
            </div>
          `
        )
        .join('');
    }

    document.getElementById('cart-subtotal').textContent = formatPrice(m.subtotalPln);
    const discRow = document.getElementById('cart-discount-row');
    if (m.promo && m.discountPln > 0) {
      discRow.style.display = 'flex';
      document.getElementById('cart-discount-code').textContent = state.promoCode;
      document.getElementById('cart-discount-val').textContent = `−${formatPrice(m.discountPln)}`;
    } else {
      discRow.style.display = 'none';
    }
    const freeLabel = state.currency === 'EUR' ? dict.cart_free_eur : dict.cart_free;
    document.getElementById('cart-shipping').textContent = m.afterDiscount === 0 ? '—' : m.freeShipping ? freeLabel : formatPrice(m.shippingPln);
    document.getElementById('cart-grand').textContent = formatPrice(m.grandPln);

    const checkoutBtn = document.getElementById('checkout-open-btn');
    checkoutBtn.disabled = state.cart.length === 0;
    checkoutBtn.style.opacity = state.cart.length === 0 ? '0.45' : '1';
  }

  function openCart() {
    closeAllOverlays();
    renderCart();
    openBackdrop();
    document.getElementById('cart-drawer').classList.add('open');
  }

  function bindCartEvents() {
    document.getElementById('open-cart-btn').addEventListener('click', openCart);

    document.getElementById('cart-items').addEventListener('click', e => {
      const rem = e.target.closest('[data-cart-remove]');
      if (rem) {
        state.cart = state.cart.filter(i => i.key !== rem.dataset.cartRemove);
        saveState();
        renderCart();
        return;
      }
      const deltaBtn = e.target.closest('[data-cart-delta]');
      if (deltaBtn) {
        const item = state.cart.find(i => i.key === deltaBtn.dataset.cartDelta);
        if (!item) return;
        item.qty += Number(deltaBtn.dataset.delta);
        if (item.qty <= 0) state.cart = state.cart.filter(i => i.key !== item.key);
        else item.qty = Math.min(10, item.qty);
        saveState();
        renderCart();
      }
    });

    document.getElementById('promo-form').addEventListener('submit', e => {
      e.preventDefault();
      const code = document.getElementById('promo-input').value.trim().toUpperCase();
      const msg = document.getElementById('promo-msg');
      if (PROMO_CODES[code]) {
        state.promoCode = code;
        saveState();
        renderCart();
        renderCatalog();
        msg.textContent = t().promo_applied(PROMO_CODES[code].label);
        showToast(t().toast_promo(code));
      } else {
        msg.textContent = t().promo_invalid;
      }
    });

    document.getElementById('checkout-open-btn').addEventListener('click', () => {
      if (state.cart.length === 0) return;
      openCheckout();
    });
  }

  // ── 3-Step Hardware-Tag Checkout Modal ──────────────────────────────────
  function openCheckout() {
    closeAllOverlays();
    state.checkout.step = 1;
    renderCheckout();
    openBackdrop();
    document.getElementById('checkout-modal').classList.add('open');
  }

  function renderCheckout() {
    const dict = t();
    const body = document.getElementById('checkout-body');
    const m = getCartMetrics();
    const deliveryObj = dict.co_deliveries.find(d => d.id === state.checkout.delivery) || dict.co_deliveries[0];
    const shipCost = m.freeShipping ? 0 : deliveryObj.costPln;
    const finalTotal = m.afterDiscount + shipCost;

    const stepsBar = `
      <div class="hw-steps">
        <div class="hw-step${state.checkout.step === 1 ? ' active' : ''}">${dict.co_steps[0]}</div>
        <div class="hw-step${state.checkout.step === 2 ? ' active' : ''}">${dict.co_steps[1]}</div>
        <div class="hw-step${state.checkout.step === 3 ? ' active' : ''}">${dict.co_steps[2]}</div>
      </div>
    `;

    if (state.checkout.step === 1) {
      body.innerHTML = `
        ${stepsBar}
        <div style="font-size:0.72rem;font-weight:700;letter-spacing:1.2px;">${dict.co_choose_del(m.totalCount, formatPrice(finalTotal))}</div>
        <div class="hw-option-stack">
          ${dict.co_deliveries
            .map(d => {
              const costLabel = m.freeShipping || d.costPln === 0 ? dict.co_free : formatPrice(d.costPln);
              return `
                <button type="button" class="hw-option-btn${state.checkout.delivery === d.id ? ' selected' : ''}" data-delivery="${d.id}">
                  <span>${d.name} (${d.eta})</span>
                  <span>${costLabel}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <form id="checkout-step1-form" class="hw-form-grid">
          <div class="hw-field">
            <label for="co-name">${dict.co_name}</label>
            <input id="co-name" required value="${state.checkout.form.name}" placeholder="JAN KOWALSKI">
          </div>
          <div class="hw-field">
            <label for="co-email">${dict.co_email}</label>
            <input id="co-email" type="email" required value="${state.checkout.form.email}" placeholder="JAN@FOGGY.DJ">
          </div>
          <div class="hw-field">
            <label for="co-phone">${dict.co_phone}</label>
            <input id="co-phone" required value="${state.checkout.form.phone}" placeholder="+48 500 000 000">
          </div>
          <div class="hw-field">
            <label for="co-locker">${state.checkout.delivery === 'inpost' ? dict.co_locker : dict.co_address}</label>
            <input id="co-locker" required value="${state.checkout.delivery === 'inpost' ? state.checkout.form.locker : state.checkout.form.address}" placeholder="${state.checkout.delivery === 'inpost' ? 'WAW224M' : 'WARSAW, ...'}">
          </div>
          <div class="hw-field full" style="margin-top:6px;">
            <button type="submit" class="hw-submit-btn">${dict.co_next_pay}</button>
          </div>
        </form>
      `;

      body.querySelectorAll('[data-delivery]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.checkout.delivery = btn.dataset.delivery;
          renderCheckout();
        });
      });

      document.getElementById('checkout-step1-form').addEventListener('submit', e => {
        e.preventDefault();
        state.checkout.form.name = document.getElementById('co-name').value.trim();
        state.checkout.form.email = document.getElementById('co-email').value.trim();
        state.checkout.form.phone = document.getElementById('co-phone').value.trim();
        const locVal = document.getElementById('co-locker').value.trim();
        if (state.checkout.delivery === 'inpost') state.checkout.form.locker = locVal;
        else state.checkout.form.address = locVal;
        state.checkout.step = 2;
        renderCheckout();
      });
    } else if (state.checkout.step === 2) {
      body.innerHTML = `
        ${stepsBar}
        <div style="border:1px solid #000;padding:12px 14px;font-size:0.72rem;display:flex;justify-content:space-between;font-weight:700;">
          <span>${dict.co_to_pay} (${deliveryObj.name}):</span>
          <span>${formatPrice(finalTotal)}</span>
        </div>
        <div style="font-size:0.72rem;font-weight:700;letter-spacing:1.2px;">${dict.co_choose_pay}</div>
        <div class="hw-option-stack">
          ${dict.co_payments
            .map(
              pay => `
                <button type="button" class="hw-option-btn${state.checkout.payment === pay.id ? ' selected' : ''}" data-payment="${pay.id}">
                  <span>${pay.name}</span>
                  <span>${state.checkout.payment === pay.id ? '[✓]' : '[ ]'}</span>
                </button>
              `
            )
            .join('')}
        </div>
        <div style="font-size:0.66rem;line-height:1.5;opacity:0.8;">${dict.co_demo_note}</div>
        <div style="display:grid;grid-template-columns:120px 1fr;gap:8px;">
          <button type="button" class="hw-option-btn" id="co-back-1" style="justify-content:center;">${dict.co_back}</button>
          <button type="button" class="hw-submit-btn" id="co-confirm-btn">${dict.co_order_btn(formatPrice(finalTotal))}</button>
        </div>
      `;

      body.querySelectorAll('[data-payment]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.checkout.payment = btn.dataset.payment;
          renderCheckout();
        });
      });

      document.getElementById('co-back-1').addEventListener('click', () => {
        state.checkout.step = 1;
        renderCheckout();
      });

      document.getElementById('co-confirm-btn').addEventListener('click', () => {
        const rand = Math.floor(1000 + Math.random() * 9000);
        state.checkout.orderId = `FG-2026-${rand}`;
        state.checkout.lastSummary = { total: formatPrice(finalTotal), delivery: deliveryObj.name, payment: state.checkout.payment.toUpperCase() };
        state.cart = [];
        saveState();
        renderCart();
        state.checkout.step = 3;
        renderCheckout();
        showToast(dict.toast_order(state.checkout.orderId));
      });
    } else {
      const s = state.checkout.lastSummary;
      body.innerHTML = `
        ${stepsBar}
        <div style="border:2px solid #000;padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:0.7rem;font-weight:700;letter-spacing:1.6px;">${dict.co_confirmed}</div>
          <div style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;">#${state.checkout.orderId}</div>
          <div style="font-size:0.74rem;line-height:1.6;">
            ${dict.co_recipient}: <strong>${state.checkout.form.name || 'OPERATIVE'}</strong><br>
            ${dict.co_email}: <strong>${state.checkout.form.email || 'PLAYTEST@FOGGY.DJ'}</strong><br>
            ${dict.co_delivery_lbl}: <strong>${s.delivery}</strong><br>
            ${dict.co_payment_lbl}: <strong>${s.payment}</strong> // ${dict.co_amount_lbl}: <strong>${s.total}</strong>
          </div>
          <svg class="barcode-svg" viewBox="0 0 240 28" preserveAspectRatio="none" aria-hidden="true" style="margin-top:6px;">
            <g fill="#000000">
              <rect x="0" y="0" width="5" height="28"/><rect x="8" y="0" width="2" height="28"/>
              <rect x="14" y="0" width="6" height="28"/><rect x="24" y="0" width="3" height="28"/>
              <rect x="31" y="0" width="7" height="28"/><rect x="42" y="0" width="2" height="28"/>
              <rect x="48" y="0" width="5" height="28"/><rect x="57" y="0" width="2" height="28"/>
              <rect x="63" y="0" width="8" height="28"/><rect x="75" y="0" width="3" height="28"/>
              <rect x="82" y="0" width="4" height="28"/><rect x="90" y="0" width="6" height="28"/>
              <rect x="100" y="0" width="2" height="28"/><rect x="106" y="0" width="7" height="28"/>
              <rect x="117" y="0" width="2" height="28"/><rect x="123" y="0" width="5" height="28"/>
              <rect x="132" y="0" width="3" height="28"/><rect x="139" y="0" width="8" height="28"/>
              <rect x="151" y="0" width="2" height="28"/><rect x="157" y="0" width="4" height="28"/>
              <rect x="165" y="0" width="6" height="28"/><rect x="175" y="0" width="2" height="28"/>
              <rect x="181" y="0" width="7" height="28"/><rect x="192" y="0" width="3" height="28"/>
              <rect x="199" y="0" width="5" height="28"/><rect x="208" y="0" width="2" height="28"/>
              <rect x="214" y="0" width="8" height="28"/><rect x="226" y="0" width="4" height="28"/>
              <rect x="234" y="0" width="6" height="28"/>
            </g>
          </svg>
        </div>
        <button type="button" class="hw-submit-btn" data-close-all>${dict.co_return_store}</button>
      `;
    }
  }

  // ── Info / Size Guide Modal ─────────────────────────────────────────────
  function openInfoModal(key) {
    const info = t().info[key];
    if (!info) return;
    closeAllOverlays();
    document.getElementById('info-modal-title').textContent = info.title;
    document.getElementById('info-modal-body').innerHTML = info.html;
    openBackdrop();
    document.getElementById('info-modal').classList.add('open');
  }

  // ── Language & Currency Dropdowns (Marathon Invert-to-Yellow Behavior) ──
  function setupDropdown(triggerId, menuId, arrowId, onSelect) {
    const trigger = document.getElementById(triggerId);
    const menu = document.getElementById(menuId);
    const arrow = document.getElementById(arrowId);

    function close() {
      menu.classList.remove('open');
      trigger.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      arrow.textContent = '[⌄]';
    }

    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = !menu.classList.contains('open');
      // Close all other dropdowns first
      document.querySelectorAll('.currency-menu.open').forEach(m => {
        m.classList.remove('open');
        const tr = m.previousElementSibling;
        if (tr) {
          tr.classList.remove('open');
          tr.setAttribute('aria-expanded', 'false');
          const arr = tr.querySelector('[id$="-arrow"]');
          if (arr) arr.textContent = '[⌄]';
        }
      });
      if (willOpen) {
        menu.classList.add('open');
        trigger.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        arrow.textContent = '[^]';
      }
    });

    menu.addEventListener('click', e => {
      const opt = e.target.closest('.currency-option');
      if (!opt) return;
      onSelect(opt);
      close();
    });

    document.addEventListener('click', close);
  }

  function initDropdowns() {
    const langLabel = document.getElementById('lang-label');
    const langMenu = document.getElementById('lang-menu');
    const curLabel = document.getElementById('currency-label');
    const curMenu = document.getElementById('currency-menu');

    function syncLangUI() {
      langLabel.textContent = state.lang.toUpperCase();
      langMenu.querySelectorAll('[data-lang]').forEach(opt => {
        opt.classList.toggle('selected', opt.dataset.lang === state.lang);
      });
    }

    function syncCurrencyUI() {
      curLabel.textContent = state.currency;
      curMenu.querySelectorAll('[data-currency]').forEach(opt => {
        opt.classList.toggle('selected', opt.dataset.currency === state.currency);
      });
    }

    syncLangUI();
    syncCurrencyUI();

    setupDropdown('lang-trigger', 'lang-menu', 'lang-arrow', opt => {
      const newLang = opt.dataset.lang;
      if (newLang && newLang !== state.lang) {
        state.lang = newLang;
        saveState();
        syncLangUI();
        applyTranslations();
        showToast(t().toast_lang);
      }
    });

    setupDropdown('currency-trigger', 'currency-menu', 'currency-arrow', opt => {
      const newCur = opt.dataset.currency;
      if (newCur && newCur !== state.currency) {
        state.currency = newCur;
        saveState();
        syncCurrencyUI();
        renderSpotlight();
        renderCatalog();
        renderCart();
        if (document.getElementById('pdp-modal').classList.contains('open')) renderPdp();
        if (document.getElementById('checkout-modal').classList.contains('open')) renderCheckout();
        showToast(t().toast_currency(newCur));
      }
    });
  }

  // ── Global UI Delegates ─────────────────────────────────────────────────
  function bindGlobalUI() {
    const vid = document.getElementById('hero-video');
    const toggleBtn = document.getElementById('hero-video-toggle');
    if (vid && toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (vid.paused) {
          vid.play().catch(() => {});
          toggleBtn.textContent = '||';
        } else {
          vid.pause();
          toggleBtn.textContent = '▶';
        }
      });
    }

    const mobBtn = document.getElementById('mobile-menu-btn');
    const mobDrawer = document.getElementById('mobile-drawer');
    mobBtn.addEventListener('click', () => {
      const open = mobDrawer.classList.toggle('open');
      mobBtn.textContent = open ? '✕' : '☰';
      mobBtn.setAttribute('aria-expanded', String(open));
    });
    mobDrawer.addEventListener('click', e => {
      if (e.target.closest('a, button')) {
        mobDrawer.classList.remove('open');
        mobBtn.textContent = '☰';
        mobBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', e => {
      if (e.target.closest('[data-close-all]') || e.target === backdrop) {
        closeAllOverlays();
        return;
      }
      const infoBtn = e.target.closest('[data-open-info]');
      if (infoBtn) {
        openInfoModal(infoBtn.dataset.openInfo);
        return;
      }
      const lookProd = e.target.closest('.lookbook-chapter [data-open-product]');
      if (lookProd) {
        openPdp();
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    document.getElementById('notify-form').addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('notify-email').value.trim();
      if (!email) return;
      state.promoCode = 'BALCONY10';
      saveState();
      renderCart();
      renderCatalog();
      document.getElementById('notify-feedback').textContent = t().notify_success(email.toUpperCase());
      document.getElementById('notify-email').value = '';
      showToast(t().toast_notify);
    });
  }

  // ── Boot ────────────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    bindMatrixScramble();
    initDropdowns();
    bindSpotlightControls();
    bindCatalogEvents();
    bindPdpEvents();
    bindCartEvents();
    bindGlobalUI();
    applyTranslations();
  });
})();
