// Data store layer for FoGGy Store (supports Cloudflare KV when bound as env.FOGGY_KV,
// with graceful in-memory store fallback so admin, catalog, promos & checkout work immediately).

const SEED_ORDERS = [
  {
    id: 'FG-2026-1042',
    createdAt: '2026-11-30T08:15:00.000Z',
    status: 'paid',
    customer: {
      name: 'Kacper Nowak',
      email: 'kacper.nowak@example.pl',
      phone: '+48 601 234 567'
    },
    delivery: {
      method: 'inpost',
      label: 'InPost Paczkomat 24/7',
      destination: 'WAW224M',
      costPln: 15,
      trackingNumber: '620000019283746500112233',
      furgonetkaId: 'FRG-884120'
    },
    payment: {
      provider: 'przelewy24',
      status: 'confirmed',
      sessionId: 'p24_fg_1042'
    },
    items: [
      { sku: 'FG-TEE', name: 'FOGGY TEE', size: 'L', qty: 1, unitPricePln: 179 }
    ],
    promoCode: 'BALCONY10',
    discountPln: 18,
    totalPln: 176
  },
  {
    id: 'FG-2026-1041',
    createdAt: '2026-11-29T19:40:00.000Z',
    status: 'shipped',
    customer: {
      name: 'Zofia Kowalczyk',
      email: 'zofia.k@example.pl',
      phone: '+48 512 987 654'
    },
    delivery: {
      method: 'dpd',
      label: 'Kurier DPD',
      destination: 'ul. Piotrkowska 88/12, 90-001 Łódź',
      costPln: 0,
      trackingNumber: '00009918273645PL',
      furgonetkaId: 'FRG-883904'
    },
    payment: {
      provider: 'przelewy24',
      status: 'confirmed',
      sessionId: 'p24_fg_1041'
    },
    items: [
      { sku: 'FG-TEE', name: 'FOGGY TEE', size: 'M', qty: 2, unitPricePln: 179 }
    ],
    promoCode: null,
    discountPln: 0,
    totalPln: 358
  }
];

export const DEFAULT_STORE_CONFIG = {
  settings: {
    freeShippingPln: 350,
    eurRate: 4.25
  },
  promos: [
    { code: 'BALCONY10', percent: 10, active: true, note: 'Kod powitalny -10%' },
    { code: 'FOGGYVIP', percent: 15, active: true, note: 'Kod VIP -15%' }
  ],
  products: [
    {
      id: 'hat',
      sku: 'FG-HAT',
      pricePln: 119,
      sizes: ['ONE SIZE'],
      defaultSize: 'ONE SIZE',
      published: true,
      inStock: true,
      images: [],
      pl: {
        cardName: 'FOGGY HAT',
        shortName: 'HAT',
        desc: 'Czarna czapka 6-panel z grubo tkanej bawełny szczotkowanej 320 GSM. Minimalistyczny haft 3D z symbolem FoGGy w kolorze #FEED01 oraz metalowa klamra z regulacją obwodu.',
        specs: [
          '100% ciężka bawełna czesana 320 GSM',
          'Haft 3D wysokiej gęstości (#FEED01)',
          'Uniwersalny rozmiar 54–61 cm z metalową klamrą'
        ]
      },
      en: {
        cardName: 'FOGGY HAT',
        shortName: 'HAT',
        desc: 'Black 6-panel cap crafted from heavy brushed cotton twill (320 GSM). Minimalist 3D FoGGy emblem embroidery in #FEED01 and matte metal clasp adjustment.',
        specs: [
          '100% heavyweight brushed cotton 320 GSM',
          'High-density 3D embroidery (#FEED01)',
          'One size (54–61 cm) with adjustable rear clasp'
        ]
      }
    },
    {
      id: 'hoodie',
      sku: 'FG-HOD',
      pricePln: 329,
      sizes: ['S', 'M', 'L', 'XL'],
      defaultSize: 'L',
      published: true,
      inStock: true,
      images: [],
      pl: {
        cardName: 'FOGGY HOODIE',
        shortName: 'BLUZA',
        desc: 'Ciężka bluza boxy z kapturem uszyta w Polsce z 100% bawełny pętelkowej 480 GSM. Obniżona linia ramion, podwójny kaptur i trwały sitodruk HD #FEED01.',
        specs: [
          '100% bawełna pętelkowa 480 GSM (Polska)',
          'Krój boxy oversized, podwójny kaptur',
          'Trwały sitodruk HD w kolorze #FEED01'
        ]
      },
      en: {
        cardName: 'FOGGY HOODIE',
        shortName: 'HOODIE',
        desc: 'Heavyweight boxy hoodie cut and sewn in Poland from 480 GSM 100% French terry cotton. Dropped shoulders, double-lined hood, and HD #FEED01 screenprint.',
        specs: [
          '100% 480 GSM French terry (Made in Poland)',
          'Boxy oversized cut, double-lined hood',
          'High-density #FEED01 screenprint'
        ]
      }
    },
    {
      id: 'tee',
      sku: 'FG-TEE',
      pricePln: 179,
      sizes: ['S', 'M', 'L', 'XL'],
      defaultSize: 'L',
      published: true,
      inStock: true,
      images: [],
      pl: {
        cardName: 'FOGGY TEE',
        shortName: 'KOSZULKA',
        desc: 'Ciężki męski T-shirt o kroju boxy oversized z 100% bawełny czesanej 280 GSM. Gruby ściągacz pod szyją 2.8 cm, obniżona linia ramion i centralny sitodruk HD #FEED01.',
        specs: [
          '100% bawełna czesana 280 GSM (Polska)',
          'Krój boxy oversized, gruby ściągacz 2.8 cm',
          'Sitodruk wysokiej gęstości (#FEED01)'
        ]
      },
      en: {
        cardName: 'FOGGY TEE',
        shortName: 'T-SHIRT',
        desc: 'Heavyweight men’s boxy oversized T-shirt crafted in Poland from 100% 280 GSM combed cotton. Structured 2.8 cm ribbed collar, dropped shoulders, and HD #FEED01 print.',
        specs: [
          '100% 280 GSM combed cotton (Made in Poland)',
          'Boxy oversized cut, 2.8 cm thick collar',
          'High-density #FEED01 screenprint'
        ]
      }
    }
  ]
};

let memoryOrders = null;
let memoryConfig = null;

function sanitizeProduct(raw, idx) {
  const fallback = DEFAULT_STORE_CONFIG.products[idx] || DEFAULT_STORE_CONFIG.products[0];
  const sku = String(raw?.sku || `FG-${idx + 1}`)
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 24) || `FG-${idx + 1}`;
  const id = String(raw?.id || sku.toLowerCase())
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '')
    .slice(0, 32) || `prod-${idx + 1}`;
  const pricePln = Math.max(1, Math.min(99999, Math.round(Number(raw?.pricePln) || fallback.pricePln || 100)));
  const rawSizes = Array.isArray(raw?.sizes)
    ? raw.sizes
    : String(raw?.sizes || '').split(',');
  const sizes = rawSizes
    .map(s => String(s || '').trim().toUpperCase())
    .filter(Boolean)
    .slice(0, 10);
  const finalSizes = sizes.length > 0 ? sizes : ['ONE SIZE'];
  const defaultSize = finalSizes.includes(raw?.defaultSize) ? raw.defaultSize : finalSizes[0];

  const images = Array.isArray(raw?.images)
    ? raw.images
        .map(u => String(u || '').trim())
        .filter(u => u && (u.startsWith('https://') || u.startsWith('http://') || u.startsWith('/') || u.startsWith('data:image/')))
        .slice(0, 8)
    : [];

  const plName = String(raw?.pl?.cardName || raw?.name || sku).trim().slice(0, 80) || sku;
  const plShort = String(raw?.pl?.shortName || plName).trim().slice(0, 40) || plName;
  const plDesc = String(raw?.pl?.desc || '').trim().slice(0, 1200);
  const plSpecs = Array.isArray(raw?.pl?.specs)
    ? raw.pl.specs.map(s => String(s || '').trim()).filter(Boolean).slice(0, 12)
    : [];

  const enName = String(raw?.en?.cardName || plName).trim().slice(0, 80) || plName;
  const enShort = String(raw?.en?.shortName || plShort).trim().slice(0, 40) || plShort;
  const enDesc = String(raw?.en?.desc || plDesc).trim().slice(0, 1200);
  const enSpecs = Array.isArray(raw?.en?.specs) && raw.en.specs.filter(Boolean).length > 0
    ? raw.en.specs.map(s => String(s || '').trim()).filter(Boolean).slice(0, 12)
    : plSpecs;

  return {
    id,
    sku,
    pricePln,
    sizes: finalSizes,
    defaultSize,
    published: raw?.published !== false,
    inStock: raw?.inStock !== false,
    images,
    pl: { cardName: plName, shortName: plShort, desc: plDesc, specs: plSpecs },
    en: { cardName: enName, shortName: enShort, desc: enDesc, specs: enSpecs }
  };
}

function sanitizePromo(raw) {
  const code = String(raw?.code || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 32);
  const percent = Math.max(1, Math.min(99, Math.round(Number(raw?.percent) || 0)));
  if (!code || !percent) return null;
  return {
    code,
    percent,
    active: raw?.active !== false,
    note: String(raw?.note || `-${percent}%`).trim().slice(0, 120)
  };
}

export function normalizeStoreConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const freeShippingPln = Math.max(0, Math.min(99999, Math.round(Number(src.settings?.freeShippingPln ?? DEFAULT_STORE_CONFIG.settings.freeShippingPln))));
  const eurRateRaw = Number(src.settings?.eurRate ?? DEFAULT_STORE_CONFIG.settings.eurRate);
  const eurRate = eurRateRaw > 0.5 && eurRateRaw < 50 ? Math.round(eurRateRaw * 100) / 100 : 4.25;

  const products = Array.isArray(src.products) && src.products.length > 0
    ? src.products.map((p, idx) => sanitizeProduct(p, idx))
    : structuredClone(DEFAULT_STORE_CONFIG.products);

  const seenCodes = new Set();
  const promos = Array.isArray(src.promos)
    ? src.promos
        .map(sanitizePromo)
        .filter(p => {
          if (!p || seenCodes.has(p.code)) return false;
          seenCodes.add(p.code);
          return true;
        })
    : structuredClone(DEFAULT_STORE_CONFIG.promos);

  return {
    settings: { freeShippingPln, eurRate },
    products,
    promos
  };
}

export async function getStoreConfig(env) {
  if (env.FOGGY_KV) {
    const raw = await env.FOGGY_KV.get('store_config', 'json');
    if (raw && typeof raw === 'object') return normalizeStoreConfig(raw);
    const initial = structuredClone(DEFAULT_STORE_CONFIG);
    await env.FOGGY_KV.put('store_config', JSON.stringify(initial));
    return initial;
  }
  if (!memoryConfig) memoryConfig = structuredClone(DEFAULT_STORE_CONFIG);
  return normalizeStoreConfig(memoryConfig);
}

export async function saveStoreConfig(env, nextConfig) {
  const normalized = normalizeStoreConfig(nextConfig);
  if (env.FOGGY_KV) {
    await env.FOGGY_KV.put('store_config', JSON.stringify(normalized));
  } else {
    memoryConfig = normalized;
  }
  return normalized;
}

export async function getOrders(env) {
  if (env.FOGGY_KV) {
    const raw = await env.FOGGY_KV.get('orders_list', 'json');
    if (Array.isArray(raw)) return raw;
    await env.FOGGY_KV.put('orders_list', JSON.stringify(SEED_ORDERS));
    return SEED_ORDERS;
  }
  if (!memoryOrders) memoryOrders = structuredClone(SEED_ORDERS);
  return memoryOrders;
}

export async function saveOrders(env, orders) {
  if (env.FOGGY_KV) {
    await env.FOGGY_KV.put('orders_list', JSON.stringify(orders));
    return;
  }
  memoryOrders = orders;
}

export async function addOrder(env, order) {
  const orders = await getOrders(env);
  orders.unshift(order);
  await saveOrders(env, orders);
  return order;
}

export async function updateOrder(env, id, updater) {
  const orders = await getOrders(env);
  const idx = orders.findIndex(o => o.id === id);
  if (idx === -1) return null;
  orders[idx] = updater(orders[idx]);
  await saveOrders(env, orders);
  return orders[idx];
}

export function getIntegrationsStatus(env) {
  return {
    kvBound: Boolean(env.FOGGY_KV),
    p24: {
      configured: Boolean(env.P24_MERCHANT_ID && env.P24_POS_ID && env.P24_CRC && env.P24_API_KEY),
      sandbox: env.P24_SANDBOX !== 'false',
      merchantId: env.P24_MERCHANT_ID ? `***${String(env.P24_MERCHANT_ID).slice(-3)}` : null
    },
    furgonetka: {
      configured: Boolean(env.FURGONETKA_TOKEN),
      sandbox: env.FURGONETKA_SANDBOX !== 'false'
    }
  };
}
