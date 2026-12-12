function reply(status) {
  return Response.json({ok: status === 200}, {status, headers: {'Cache-Control':'no-store'}});
}

export async function onRequest({request, env}) {
  if (request.method !== 'POST') return reply(405);
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403);
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return reply(415);
  if (Number(request.headers.get('Content-Length')) > 4096) return reply(413);

  const data = await request.json().catch(() => null);
  const {id, name, adults, children} = data || {};
  if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id) ||
      typeof name !== 'string' || !name.trim() || name.length > 120 || /[\x00-\x1f]/.test(name) ||
      !Number.isSafeInteger(adults) || adults < 1 ||
      !Number.isSafeInteger(children) || children < 0 ||
      !Number.isSafeInteger(adults + children)) return reply(400);

  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(env.RSVP_URL) ||
      !env.RSVP_SECRET || env.RSVP_SECRET.length < 32) return reply(503);
  try {
    const response = await fetch(env.RSVP_URL, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({id, name:name.trim(), adults, children, secret:env.RSVP_SECRET}),
      signal:AbortSignal.timeout(20000)
    });
    const result = response.ok && await response.json();
    return reply(result.ok === true && result.id === id ? 200 : 502);
  } catch {
    return reply(502);
  }
}
