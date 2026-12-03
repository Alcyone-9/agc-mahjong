function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
}
function cleanRoom(value) {
  return String(value || "").replace(/[^a-z0-9_-]/gi, "").slice(0, 80);
}
async function readRoom(env, room) {
  const raw = await env.ROOMS.get("room:" + room);
  const data = raw ? JSON.parse(raw) : { players: [] };
  const now = Date.now();
  data.players = (data.players || []).filter((p) => now - p.seen < 45000);
  return data;
}
async function writeRoom(env, room, data) {
  await env.ROOMS.put("room:" + room, JSON.stringify(data), { expirationTtl: 3600 });
}
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const room = cleanRoom(url.searchParams.get("room"));
  if (!room) return json({ error: "room required" }, 400);
  return json(await readRoom(env, room));
}
export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => ({}));
  const room = cleanRoom(body.room);
  const id = String(body.id || "").slice(0, 80);
  if (!room || !id) return json({ error: "room and id required" }, 400);
  const data = await readRoom(env, room);
  const now = Date.now();
  let player = data.players.find((p) => p.id === id);
  if (body.action === "stand") {
    data.players = data.players.filter((p) => p.id !== id);
  } else if (body.action === "sit") {
    if (!player) {
      if (data.players.length >= 4) return json({ error: "table full", players: data.players }, 409);
      player = { id, name: String(body.name || "Guest").slice(0, 24), balance: Math.max(0, Math.floor(Number(body.balance) || 0)), ready: false, seen: now };
      data.players.push(player);
    } else {
      player.name = String(body.name || player.name).slice(0, 24);
      player.balance = Math.max(0, Math.floor(Number(body.balance) || player.balance));
      player.seen = now;
    }
  } else if (player) {
    if (body.action === "ready") player.ready = Boolean(body.ready);
    if (body.name) player.name = String(body.name).slice(0, 24);
    if (body.balance !== undefined) player.balance = Math.max(0, Math.floor(Number(body.balance) || 0));
    player.seen = now;
  }
  await writeRoom(env, room, data);
  return json(data);
}
