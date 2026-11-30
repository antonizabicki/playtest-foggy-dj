import { jsonResponse, requireAdmin } from '../../_lib/crypto.js';

export async function onRequestGet(context) {
  const auth = await requireAdmin(context);
  if (!auth.ok) return auth.response;
  return jsonResponse({ authenticated: true, role: auth.session.role });
}
