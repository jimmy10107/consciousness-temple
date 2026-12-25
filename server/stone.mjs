// POST /api/stone  {"d":"grove"}。放在 server/ 是故意的：搬進 api/ 才會變成真的網址。
import { createHmac } from 'node:crypto';
const HEAD = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
const say = (status, v) => new Response(JSON.stringify(v), { status, headers: HEAD });
export const dayOf = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10);                 // 台灣的日期
// 來源位址只在記憶體裡停留一下：加上當天的鹽算成雜湊，原始值不寫進任何地方
export const keyOf = (ip, day, secret) => createHmac('sha256', createHmac('sha256', secret).update(day).digest()).update(ip).digest().subarray(0, 16);
export async function handle(req, { put, secret, origin, now = Date.now, on = true }) {
  try {
    if (req.method !== 'POST') return say(405, { ok: false });
    if (!on || !secret || !put) return say(503, { ok: false });
    if (req.headers.get('origin') !== origin) return say(403, { ok: false });
    if (!/^application\/json\b/.test(req.headers.get('content-type') || '')) return say(415, { ok: false });
    if (+(req.headers.get('content-length') || 0) > 64) return say(413, { ok: false });
    const raw = await req.text(); if (raw.length > 64) return say(413, { ok: false });
    let b; try { b = JSON.parse(raw); } catch { return say(400, { ok: false }); }
    if (!b || typeof b !== 'object' || Array.isArray(b) || Object.keys(b).length !== 1 || typeof b.d !== 'string' || !/^[a-z]{1,16}$/.test(b.d)) return say(400, { ok: false });
    const ip = (req.headers.get('x-vercel-forwarded-for') || req.headers.get('x-forwarded-for') || '').split(',')[0].trim(); if (!ip) return say(400, { ok: false });
    const day = dayOf(now()), r = await put(b.d, keyOf(ip, day, secret), day);
    return r === 'ok' ? say(200, { ok: true }) : r === 'again' ? say(429, { ok: false }) : r === 'full' ? say(200, { ok: true }) : say(404, { ok: false });
  } catch { return say(503, { ok: false }); }                                                        // 不把錯誤內容吐給外面
}
