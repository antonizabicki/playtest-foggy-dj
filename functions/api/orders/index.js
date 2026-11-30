import { jsonResponse, sha256Hex } from '../../_lib/crypto.js';
import { addOrder } from '../../_lib/store.js';

const CATALOG = {
  'FG-HAT': { sku: 'FG-HAT', name: 'FOGGY HAT', unitPricePln: 119, sizes: new Set(['ONE SIZE']) },
  'FG-HOD': { sku: 'FG-HOD', name: 'FOGGY HOODIE', unitPricePln: 329, sizes: new Set(['S', 'M', 'L', 'XL']) },
  'FG-TEE': { sku: 'FG-TEE', name: 'FOGGY TEE', unitPricePln: 179, sizes: new Set(['S', 'M', 'L', 'XL']) },
  'FG-001': { sku: 'FG-TEE', name: 'FOGGY TEE', unitPricePln: 179, sizes: new Set(['S', 'M', 'L', 'XL']) }
};
const FREE_SHIPPING_PLN = 350;
const DELIVERY_RATES = {
  inpost: { label: 'InPost Paczkomat 24/7 (Furgonetka)', costPln: 15 },
  dpd: { label: 'Kurier DPD (Furgonetka)', costPln: 19 }
};
const PROMO_RATES = {
  BALCONY10: 10,
  FOGGYVIP: 15
};

export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const customer = body?.customer || {};
    const deliveryMethod = body?.delivery?.method;
    const destination = String(body?.delivery?.destination || '').trim();
    const paymentMethod = String(body?.paymentMethod || 'przelewy24');
    const rawItems = Array.isArray(body?.items) ? body.items : [];

    if (!customer.name || !customer.email || !customer.phone || !destination) {
      return jsonResponse({ error: 'Uzupełnij wszystkie wymagane pola odbiorcy i dostawy.' }, 400);
    }

    const delConfig = DELIVERY_RATES[deliveryMethod];
    if (!delConfig) {
      return jsonResponse({ error: 'Wybrana metoda dostawy jest niedostępna.' }, 400);
    }

    const items = rawItems
      .map(i => {
        const prod = CATALOG[i?.sku || 'FG-TEE'];
        const qty = Math.floor(Number(i?.qty));
        if (!prod || !prod.sizes.has(i?.size) || !(qty >= 1 && qty <= 10)) return null;
        return {
          sku: prod.sku,
          name: prod.name,
          size: i.size,
          qty,
          unitPricePln: prod.unitPricePln
        };
      })
      .filter(Boolean);

    if (items.length === 0) {
      return jsonResponse({ error: 'Koszyk jest pusty.' }, 400);
    }

    const subtotalPln = items.reduce((s, i) => s + i.qty * i.unitPricePln, 0);
    const promoCode = body?.promoCode ? String(body.promoCode).trim().toUpperCase() : null;
    const promoPct = promoCode && PROMO_RATES[promoCode] ? PROMO_RATES[promoCode] : 0;
    const discountPln = promoPct ? Math.round((subtotalPln * promoPct) / 100) : 0;
    const afterDiscount = Math.max(0, subtotalPln - discountPln);
    const shippingPln = afterDiscount >= FREE_SHIPPING_PLN ? 0 : delConfig.costPln;
    const totalPln = afterDiscount + shippingPln;

    const orderId = `FG-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const sessionId = `p24_${orderId.toLowerCase()}_${Date.now()}`;

    let paymentUrl = null;
    const env = context.env;

    // Real Przelewy24 API v1 registration when credentials are configured
    if (env.P24_MERCHANT_ID && env.P24_POS_ID && env.P24_CRC && env.P24_API_KEY) {
      const amountGr = totalPln * 100;
      const merchantId = Number(env.P24_MERCHANT_ID);
      const posId = Number(env.P24_POS_ID);
      const signPayload = JSON.stringify({
        sessionId,
        merchantId,
        amount: amountGr,
        currency: 'PLN',
        crc: env.P24_CRC
      });
      const sign = await sha256Hex(signPayload);
      const baseP24 = env.P24_SANDBOX === 'false'
        ? 'https://secure.przelewy24.pl'
        : 'https://sandbox.przelewy24.pl';

      const origin = new URL(context.request.url).origin;
      const authHeader = 'Basic ' + btoa(`${posId}:${env.P24_API_KEY}`);

      const p24Res = await fetch(`${baseP24}/api/v1/transaction/register`, {
        method: 'POST',
        headers: {
          Authorization: authHeader,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          merchantId,
          posId,
          sessionId,
          amount: amountGr,
          currency: 'PLN',
          description: `FoGGy Store #${orderId}`,
          email: String(customer.email).trim(),
          country: 'PL',
          language: 'pl',
          urlReturn: `${origin}/store/?order=${orderId}`,
          urlStatus: `${origin}/api/p24/verify`,
          sign
        })
      });

      const p24Data = await p24Res.json().catch(() => null);
      if (p24Res.ok && p24Data?.data?.token) {
        paymentUrl = `${baseP24}/trnRequest/${p24Data.data.token}`;
      }
    }

    const order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: 'pending_payment',
      customer: {
        name: String(customer.name).trim(),
        email: String(customer.email).trim(),
        phone: String(customer.phone).trim()
      },
      delivery: {
        method: deliveryMethod,
        label: delConfig.label,
        destination,
        costPln: shippingPln,
        trackingNumber: null,
        furgonetkaId: null
      },
      payment: {
        provider: 'przelewy24',
        method: paymentMethod,
        status: paymentUrl ? 'redirected' : 'awaiting_p24_keys',
        sessionId
      },
      items,
      promoCode: promoPct ? promoCode : null,
      discountPln,
      totalPln
    };

    await addOrder(env, order);

    return jsonResponse({
      ok: true,
      orderId,
      totalPln,
      shippingPln,
      deliveryLabel: delConfig.label,
      paymentUrl
    }, 201);
  } catch (err) {
    return jsonResponse({ error: err.message || 'Order creation error' }, 500);
  }
}
