const json = (d, status = 200) =>
  Response.json(d, { status, headers: { "cache-control": "no-store" } });

async function read(db) {
  await db.prepare("CREATE TABLE IF NOT EXISTS store (id INTEGER PRIMARY KEY, data TEXT NOT NULL)").run();
  const row = await db.prepare("SELECT data FROM store WHERE id = 1").first();
  return row ? JSON.parse(row.data) : null;
}

// Publik: hanya membaca
export async function onRequestGet({ env }) {
  return json({ data: await read(env.DB) });
}

// Admin: cek password, lalu simpan
export async function onRequestPost({ request, env }) {
  const auth = request.headers.get("authorization") || "";
  if (!env.ADMIN_PASSWORD || auth !== "Bearer " + encodeURIComponent(env.ADMIN_PASSWORD))
    return json({ error: "unauthorized" }, 401);
  const text = await request.text();
  if (text.length > 200000) return json({ error: "too large" }, 413);
  let body;
  try { body = JSON.parse(text); } catch { return json({ error: "bad json" }, 400); }
  const current = await read(env.DB);
  if (!body.data) return json({ data: current });
  if (!body.data.set || !Array.isArray(body.data.produk)) return json({ error: "bad data" }, 400);
  await env.DB.prepare("INSERT OR REPLACE INTO store (id, data) VALUES (1, ?)")
    .bind(JSON.stringify(body.data)).run();
  return json({ ok: true });
}
