// Ânimo · robô de postagem no Instagram (Dabar Studio)
// Publica no @app.animo os itens da fila (robo/fila.json) quando chega a hora.
import { createClient } from "jsr:@supabase/supabase-js@2";
function secretKey() {
  const k = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"); if (k) return k;
  try { const j = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}"); return j.default ?? Object.values(j)[0]; } catch { return ""; }
}
const db = createClient(Deno.env.get("SUPABASE_URL")!, secretKey() as string, { auth: { persistSession: false } });
const FILA = "https://dabarstudio.github.io/animo/robo/fila.json";
const G = "https://graph.instagram.com/v21.0";
const CONTA = "app.animo";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
type Item = { id: string; at: string; imgs: string[]; cap: string };

async function cfg(k: string) { const { data } = await db.from("animo_cfg").select("v").eq("k", k).maybeSingle(); return data?.v ?? null; }
async function setCfg(k: string, v: string) { await db.from("animo_cfg").upsert({ k, v }); }
async function log(item: string, ok: boolean, info: string) { await db.from("animo_ig_log").insert({ item, ok, info: info.slice(0, 900) }); }

async function api(path: string, params: Record<string, string>, method = "POST") {
  const u = new URL(G + path); const body = new URLSearchParams(params);
  const r = method === "GET" ? await fetch(u + "?" + body) : await fetch(u, { method, body });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error?.message ?? `HTTP ${r.status}`);
  return j;
}
async function me(token: string) { return await api("/me", { fields: "user_id,username", access_token: token }, "GET"); }
async function waitReady(id: string, token: string) {
  for (let i = 0; i < 20; i++) {
    const s = await api(`/${id}`, { fields: "status_code", access_token: token }, "GET");
    if (s.status_code === "FINISHED") return;
    if (s.status_code === "ERROR" || s.status_code === "EXPIRED") throw new Error("container " + s.status_code);
    await new Promise(r => setTimeout(r, 3000));
  }
  throw new Error("tempo esgotado preparando a mídia");
}
async function publish(it: Item, token: string, uid: string) {
  let creation: string;
  if (it.imgs.length === 1) {
    creation = (await api(`/${uid}/media`, { image_url: it.imgs[0], caption: it.cap, access_token: token })).id;
  } else {
    const kids: string[] = [];
    for (const img of it.imgs) kids.push((await api(`/${uid}/media`, { image_url: img, is_carousel_item: "true", access_token: token })).id);
    for (const k of kids) await waitReady(k, token);
    creation = (await api(`/${uid}/media`, { media_type: "CAROUSEL", children: kids.join(","), caption: it.cap, access_token: token })).id;
  }
  await waitReady(creation, token);
  return (await api(`/${uid}/media_publish`, { creation_id: creation, access_token: token })).id;
}
async function refreshIfOld(token: string) {
  const last = Number(await cfg("ig_refreshed") ?? "0");
  if (Date.now() - last < 7 * 864e5) return token;
  try {
    const r = await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`);
    const j = await r.json();
    if (j.access_token) { await setCfg("ig_token", j.access_token); await setCfg("ig_refreshed", String(Date.now())); return j.access_token as string; }
  } catch (e) { await log("refresh", false, String(e)); }
  return token;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const fila: Item[] = await fetch(FILA + "?t=" + Date.now()).then(r => r.json());
    const { data: logs } = await db.from("animo_ig_log").select("item, ok, info, at").order("at", { ascending: false }).limit(400);
    const done = new Set((logs ?? []).filter(l => l.ok).map(l => l.item));
    const fails = (id: string) => (logs ?? []).filter(l => !l.ok && l.item === id).length;
    if (req.method === "GET") {
      const tok = await cfg("ig_token"); let conta = null;
      if (tok) { try { conta = (await me(tok)).username; } catch { conta = "chave inválida ou vencida"; } }
      const prox = fila.find(i => !done.has(i.id));
      return json({ conectado: !!tok, conta, publicados: done.size, total: fila.length, proximo: prox ? { id: prox.id, quando: prox.at } : null, ultimos: (logs ?? []).slice(0, 8) });
    }
    const b = await req.json();
    if (b.mode === "token") {
      const t = String(b.token || "").trim(); if (t.length < 20) return json({ error: "chave vazia" }, 400);
      let m; try { m = await me(t); } catch (e) { return json({ error: "A chave não funcionou: " + (e as Error).message }, 400); }
      if (String(m.username).toLowerCase() !== CONTA) return json({ error: `Essa chave é da conta @${m.username}, não do @${CONTA}.` }, 400);
      await setCfg("ig_token", t); await setCfg("ig_uid", String(m.user_id)); await setCfg("ig_refreshed", String(Date.now()));
      return json({ ok: true, conta: m.username });
    }
    if (b.mode === "cron") {
      if (!b.secret || b.secret !== await cfg("cron")) return json({ error: "não autorizado" }, 401);
      let token = await cfg("ig_token"); const uid = await cfg("ig_uid");
      if (!token || !uid) return json({ ok: true, info: "sem chave ainda" });
      token = await refreshIfOld(token);
      const now = Date.now();
      const due = fila.find(i => !done.has(i.id) && Date.parse(i.at) <= now && fails(i.id) < 3);
      if (!due) return json({ ok: true, info: "nada para agora" });
      try { const id = await publish(due, token, uid); await log(due.id, true, "publicado " + id); return json({ ok: true, publicado: due.id }); }
      catch (e) { await log(due.id, false, String((e as Error).message ?? e)); return json({ ok: false, item: due.id, error: String(e) }); }
    }
    return json({ error: "modo desconhecido" }, 400);
  } catch (e) { return json({ error: String((e as Error)?.message ?? e) }, 500); }
});
