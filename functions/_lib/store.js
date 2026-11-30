// Data store layer for FoGGy Store (supports Cloudflare KV when bound as env.FOGGY_KV,
// with graceful in-memory store fallback so admin & checkout work immediately).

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
      label: 'InPost Paczkomat 24/7 (Furgonetka)',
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
      { sku: 'FG-001', name: 'DRIVEN BY BASS TEE', size: 'L', qty: 1, unitPricePln: 179 }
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
      label: 'Kurier DPD (Furgonetka)',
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
      { sku: 'FG-001', name: 'DRIVEN BY BASS TEE', size: 'M', qty: 2, unitPricePln: 179 }
    ],
    promoCode: null,
    discountPln: 0,
    totalPln: 358
  }
];

let memoryOrders = null;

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
