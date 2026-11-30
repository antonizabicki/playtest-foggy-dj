import { jsonResponse, requireAdmin } from '../../../_lib/crypto.js';
import { getOrders, updateOrder } from '../../../_lib/store.js';

const ALLOWED_STATUSES = new Set(['pending_payment', 'paid', 'processing', 'shipped', 'cancelled']);

export async function onRequestPatch(context) {
  const auth = await requireAdmin(context);
  if (!auth.ok) return auth.response;

  const orderId = context.params.id;
  const body = await context.request.json().catch(() => ({}));

  // Action: create Furgonetka.pl shipment
  if (body?.action === 'create_furgonetka') {
    const orders = await getOrders(context.env);
    const target = orders.find(o => o.id === orderId);
    if (!target) return jsonResponse({ error: 'Order not found' }, 404);

    let furgonetkaId = null;
    let trackingNumber = null;
    const token = context.env.FURGONETKA_TOKEN;

    if (token) {
      const baseFurgonetka = context.env.FURGONETKA_SANDBOX === 'false'
        ? 'https://api.furgonetka.pl'
        : 'https://api.sandbox.furgonetka.pl';

      const res = await fetch(`${baseFurgonetka}/packages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/vnd.furgonetka.v1+json',
          Accept: 'application/vnd.furgonetka.v1+json'
        },
        body: JSON.stringify({
          service_id: target.delivery.method === 'inpost' ? 'inpost' : 'dpd',
          receiver: {
            name: target.customer.name,
            email: target.customer.email,
            phone: target.customer.phone,
            point: target.delivery.method === 'inpost' ? target.delivery.destination : undefined,
            street: target.delivery.method === 'dpd' ? target.delivery.destination : undefined
          },
          parcels: [{ weight: 0.5, width: 35, height: 6, depth: 25, description: `FoGGy Store #${target.id}` }],
          user_reference_number: target.id
        })
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        return jsonResponse({ error: 'Furgonetka API error', details: data }, 502);
      }
      furgonetkaId = data?.package_id || `FRG-${Date.now()}`;
      trackingNumber = data?.tracking_number || 'W_GENEROWANIU';
    } else {
      // Preview / sandbox generation when FURGONETKA_TOKEN is not yet bound
      furgonetkaId = `FRG-${Math.floor(100000 + Math.random() * 900000)}`;
      trackingNumber = target.delivery.method === 'inpost'
        ? `6200000${Math.floor(100000000000 + Math.random() * 899999999999)}`
        : `0000${Math.floor(1000000000 + Math.random() * 8999999999)}PL`;
    }

    const updated = await updateOrder(context.env, orderId, o => ({
      ...o,
      status: 'shipped',
      delivery: {
        ...o.delivery,
        furgonetkaId,
        trackingNumber
      }
    }));

    return jsonResponse({ ok: true, order: updated, liveApi: Boolean(token) });
  }

  // Standard status update
  if (body?.status && ALLOWED_STATUSES.has(body.status)) {
    const updated = await updateOrder(context.env, orderId, o => ({
      ...o,
      status: body.status
    }));
    if (!updated) return jsonResponse({ error: 'Order not found' }, 404);
    return jsonResponse({ ok: true, order: updated });
  }

  return jsonResponse({ error: 'Invalid update payload' }, 400);
}
