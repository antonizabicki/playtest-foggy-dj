import { jsonResponse, sha256Hex } from '../../_lib/crypto.js';
import { getOrders, updateOrder } from '../../_lib/store.js';

// Przelewy24 server-to-server webhook verification (urlStatus)
export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const env = context.env;
    if (!env.P24_MERCHANT_ID || !env.P24_POS_ID || !env.P24_CRC || !env.P24_API_KEY) {
      return jsonResponse({ error: 'P24 not configured' }, 503);
    }

    const { sessionId, orderId: p24OrderId, amount, currency } = body;
    const merchantId = Number(env.P24_MERCHANT_ID);
    const posId = Number(env.P24_POS_ID);

    const sign = await sha256Hex(
      JSON.stringify({
        sessionId,
        orderId: Number(p24OrderId),
        amount: Number(amount),
        currency: currency || 'PLN',
        crc: env.P24_CRC
      })
    );

    const baseP24 = env.P24_SANDBOX === 'false'
      ? 'https://secure.przelewy24.pl'
      : 'https://sandbox.przelewy24.pl';

    const verifyRes = await fetch(`${baseP24}/api/v1/transaction/verify`, {
      method: 'PUT',
      headers: {
        Authorization: 'Basic ' + btoa(`${posId}:${env.P24_API_KEY}`),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        merchantId,
        posId,
        sessionId,
        amount: Number(amount),
        currency: currency || 'PLN',
        orderId: Number(p24OrderId),
        sign
      })
    });

    if (!verifyRes.ok) {
      return jsonResponse({ error: 'Verification failed' }, 400);
    }

    const orders = await getOrders(env);
    const match = orders.find(o => o.payment?.sessionId === sessionId);
    if (match) {
      await updateOrder(env, match.id, o => ({
        ...o,
        status: 'paid',
        payment: { ...o.payment, status: 'confirmed', p24OrderId }
      }));
    }

    return jsonResponse({ status: 'OK' });
  } catch {
    return jsonResponse({ error: 'Bad request' }, 400);
  }
}
