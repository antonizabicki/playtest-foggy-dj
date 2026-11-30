import { jsonResponse, requireAdmin } from '../../_lib/crypto.js';
import { getIntegrationsStatus, getOrders } from '../../_lib/store.js';

export async function onRequestGet(context) {
  const auth = await requireAdmin(context);
  if (!auth.ok) return auth.response;

  const orders = await getOrders(context.env);
  const integrations = getIntegrationsStatus(context.env);

  const stats = {
    totalOrders: orders.length,
    revenuePln: orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + (o.totalPln || 0), 0),
    pendingCount: orders.filter(o => o.status === 'pending_payment' || o.status === 'paid').length,
    shippedCount: orders.filter(o => o.status === 'shipped').length
  };

  return jsonResponse({ orders, stats, integrations });
}
