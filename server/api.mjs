// 廟外的 API。同一份在 Supabase Edge Function、Node、測試裡都能跑：只用標準的 Request／Response 和 WebCrypto。
// q(name, args) 只會呼叫 temple 結構裡的函式，拼不出別的 SQL。
import { heavy } from '../src/core/words.js'; import { tidy, readDef } from '../src/world/say.js';
const HEAD = { 'Content-Type': 'application/json; charset=utf-8', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'" };
// 瀏覽器一律不留；只讓前面的 CDN 幫忙擋一下人潮
const send = (v, status = 200, sec = 0) => new Response(JSON.stringify(v), { status, headers: { ...HEAD, 'Cache-Control': sec ? 'public, max-age=0, must-revalidate' : 'no-store', ...(sec ? { 'Vercel-CDN-Cache-Control': `max-age=${sec}` } : {}) } }), no = (why, status = 400, more) => send({ ok: false, why, ...more }, status);
const enc = new TextEncoder(), B32 = 'abcdefghijklmnopqrstuvwxyz234567', S = crypto.subtle;
export const b32 = (u8) => { let v = 0, n = 0, s = ''; for (const b of u8) { v = (v << 8) | b; n += 8; while (n >= 5) { s += B32[(v >> (n - 5)) & 31]; n -= 5; } v &= 255; } return s; };
const un64 = (s) => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, (c) => c.charCodeAt(0)); }, hex = (u8) => [...u8].map((b) => b.toString(16).padStart(2, '0')).join('');
export const idOf = async (pub) => b32(new Uint8Array(await S.digest('SHA-256', pub)).subarray(0, 10)); const newId = () => b32(crypto.getRandomValues(new Uint8Array(10)));
const ID = /^[a-z2-7]{16}$/, BOARD = /^[a-z][a-z0-9]{1,15}$/, STATUS = { many: 429, again: 429, full: 429, closed: 403, blocked: 403, keeper: 403, helper: 403, own: 403, gone: 404, replay: 409, enough: 409, card: 409 };
// 只看網段：IPv6 取前 64 位。原始位址用完就丟，寫進資料庫的是加了當天鹽的雜湊
export const netOf = (ip) => { if (!ip.includes(':')) return ip; const [a, b = ''] = ip.split('::'), h = a.split(':').filter(Boolean); if (ip.includes('::')) { const t = b.split(':').filter(Boolean); while (h.length + t.length < 8) h.push('0'); h.push(...t); } return h.slice(0, 4).map((x) => x.replace(/^0+(?=.)/, '')).join(':'); };
const is = { id: (s) => typeof s === 'string' && ID.test(s), kind: (s) => ['isle', 'card', 'board'].includes(s), ref: (k, s) => typeof s === 'string' && (k === 'board' ? BOARD : ID).test(s), bool: (b) => typeof b === 'boolean', int: (n, a, b) => Number.isInteger(n) && n >= a && n <= b };
const only = (v, keys) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === keys.length && keys.every((k) => k in v);

// keep：讀取的結果在記憶體裡留幾秒，人多的時候不用每次都問資料庫。剛送過東西的人會帶 ?v=，跳過這一層
export function createApi({ q: ask, origins, now = Date.now, keep = 0 }) {
  const q = ask, held = new Map(), read1 = async (name, args, fresh) => { const k = name + '|' + args.join('|'), t = now(), h = held.get(k); if (keep && !fresh && h && t - h.t < keep * 1000) return h.v; const v = ask(name, args); if (keep) { if (held.size > 200) held.clear(); held.set(k, { t, v }); v.catch(() => held.delete(k)); } return v; };
  // 每個動作：[要帶的欄位, 是不是寫入, 做什麼]。回傳 null 代表格式不對
  const DO = {
    me: [[], false, (p) => q('mine', [p.id])],
    isle: [['code', 'parts', 'card'], true, (p, v, e) => (typeof v.code === 'string' && /^[A-Za-z0-9_-]{4,11000}$/.test(v.code) && is.int(v.parts, 1, 1200) && (v.card === null || is.id(v.card)) ? q('isle_put', [p.id, newId(), v.code, v.parts, v.card, e.b, e.s]) : null)],
    card: [['board', 'f'], true, (p, v, e) => { if (typeof v.board !== 'string' || !BOARD.test(v.board) || !Array.isArray(v.f) || v.f.length < 1 || v.f.length > 3) return null; const f = []; for (const s of v.f) { const t = tidy(s, 30); if (!t.s) return { ok: false, why: t.why === 'contact' ? 'contact' : 'bad' }; f.push(t.s); } if (heavy(f.join('，')) || f.some(heavy)) return { ok: false, why: 'care' }; return q('card_put', [p.id, newId(), v.board, JSON.stringify(f), e.b, e.s]); }],
    board: [['def'], true, (p, v) => { const d = readDef(v.def); if (!d) return null; if (heavy([d.title, d.say, ...d.fields.map((f) => f.label)].join('，'))) return { ok: false, why: 'care' }; const { act, ...def } = d; return q('board_put', [p.id, 'b' + newId().slice(0, 12), JSON.stringify(def), act]); }],
    mark: [['card', 'kind'], true, (p, v) => (is.id(v.card) && ['me', 'swap', 'yes', 'no', 'rest'].includes(v.kind) ? q('mark_put', [p.id, v.card, v.kind]) : null)],
    swap: [['card', 'who'], true, (p, v) => (is.id(v.card) && is.id(v.who) ? q('swap_ok', [p.id, v.card, v.who]) : null)],
    take: [['card', 'on'], true, (p, v) => (is.id(v.card) && is.bool(v.on) ? q('wish_take', [p.id, v.card, v.on]) : null)],
    drop: [['kind', 'id'], true, (p, v) => (['isle', 'card', 'mark'].includes(v.kind) && is.id(v.id) ? q('drop_mine', [p.id, v.kind, v.id]) : null)],
    report: [['kind', 'id', 'why'], true, (p, v) => (is.kind(v.kind) && is.ref(v.kind, v.id) && is.int(v.why, 0, 4) ? q('report_put', [p.id, v.kind, v.id, v.why]) : null)],
    forget: [[], false, (p) => q('forget', [p.id])],
    queue: [[], false, (p) => q('queue', [p.id])],
    judge: [['kind', 'id', 'ok'], true, (p, v) => (is.kind(v.kind) && is.ref(v.kind, v.id) && is.bool(v.ok) ? q('judge', [p.id, v.kind, v.id, v.ok]) : null)],
    flag: [['name', 'on'], true, (p, v) => (typeof v.name === 'string' && /^[a-z.]{3,24}$/.test(v.name) && is.bool(v.on) ? q('set_flag', [p.id, v.name, v.on]) : null)],
    block: [['who'], true, (p, v) => (is.id(v.who) ? q('block', [p.id, v.who]) : null)],
  };
  const keyOf = async (req) => { const ip = (req.headers.get('x-vercel-forwarded-for') || req.headers.get('x-forwarded-for') || '').split(',')[0].trim(); if (!/^[0-9a-fA-F.:]{3,45}$/.test(ip)) return null; const salt = await q('salt_today', []), a = enc.encode(netOf(ip.toLowerCase())), m = new Uint8Array(salt.length + a.length); m.set(salt); m.set(a, salt.length); return hex(new Uint8Array(await S.digest('SHA-256', m)).subarray(0, 16)); };
  const out = (r) => (r.ok ? send(r) : no(r.why, STATUS[r.why] || 400));
  async function read(req, max) { if (!/^application\/json\b/.test(req.headers.get('content-type') || '')) return { bad: no('bad', 415) }; if (+(req.headers.get('content-length') || 0) > max) return { bad: no('bad', 413) }; const raw = await req.text(); if (raw.length > max) return { bad: no('bad', 413) }; try { const v = JSON.parse(raw); return v && typeof v === 'object' && !Array.isArray(v) ? { v } : { bad: no('bad') }; } catch { return { bad: no('bad') }; } }
  async function signed(req) {
    const { v: e, bad } = await read(req, 16000); if (bad) return bad; if (!only(e, ['k', 's', 'b']) || typeof e.k !== 'string' || !/^[\w-]{87}$/.test(e.k) || typeof e.s !== 'string' || !/^[\w-]{86}$/.test(e.s) || typeof e.b !== 'string') return no('bad');
    let pub, good = false; try { pub = un64(e.k); const key = await S.importKey('raw', pub, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']); good = await S.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, un64(e.s), enc.encode(e.b)); } catch {} if (!good) return no('sign', 401);
    let b; try { b = JSON.parse(e.b); } catch { return no('bad'); } if (!only(b, ['a', 't', 'n', 'o', 'v']) || typeof b.a !== 'string' || !Object.hasOwn(DO, b.a) || !Number.isSafeInteger(b.t) || typeof b.n !== 'string' || !/^[\w-]{16,32}$/.test(b.n)) return no('bad');
    if (!origins.includes(b.o) || req.headers.get('origin') !== b.o) return no('origin', 403); if (Math.abs(b.t - now()) > 300000) return no('time', 409, { now: now() });
    const [keys, write, run] = DO[b.a]; if (!only(b.v, keys)) return no('bad'); const id = await idOf(pub), key = await keyOf(req); if (!key) return no('bad');
    const en = await q('enter', [id, pub, b.n, key, write]); if (!en.ok) return out(en); const r = await run({ id }, b.v, e); return r === null ? no('bad') : out(r);
  }
  async function plain(req, run) { if (!origins.includes(req.headers.get('origin'))) return no('origin', 403); const { v, bad } = await read(req, 64); if (bad) return bad; const key = await keyOf(req); return key ? out((await run(v, key)) || { ok: false, why: 'bad' }) : no('bad'); }
  return async function handle(req) {
    try {
      const u = new URL(req.url), path = u.pathname.replace(/^.*?\/(api|temple)(?=\/)/, ''), [, a, b, extra] = path.split('/'); if (extra !== undefined) return no('gone', 404);
      if (req.method === 'GET') {
        const fresh = u.searchParams.has('v'), q = (name, args) => read1(name, args, fresh);
        const get = async (r, sec) => { r = await r; return r.ok ? send(r, 200, sec) : no(r.why, 404); };
        if (a === 'world' && b === undefined) return await get(q('world', []), 30);
        if (a === 'isles' && b === undefined) { const after = u.searchParams.get('after') || ''; return after && !ID.test(after) ? no('bad') : await get(q('isles', [after]), 30); }
        if (a === 'isle' && ID.test(b || '')) return await get(q('isle_doc', [b]), 300);
        if (a === 'board' && BOARD.test(b || '')) return await get(q('cards', [b]), 15);
        if (a === 'ledger' && b === undefined) { const s = u.searchParams.get('after') || '0'; return /^\d{1,12}$/.test(s) ? await get(q('ledger_from', [+s]), 60) : no('bad'); }
        return no('gone', 404);
      }
      if (req.method !== 'POST') return no('bad', 405);
      if (a === 'stone' && b === undefined) return await plain(req, (v, k) => (only(v, ['d']) && typeof v.d === 'string' && /^[a-z]{1,16}$/.test(v.d) ? q('stone', [v.d, k]) : null));
      if (a === 'light' && b === undefined) return await plain(req, (v, k) => (only(v, ['k']) && is.int(v.k, 0, 3) ? q('light', [v.k, k]) : null));
      if (a === 'do' && b === undefined) return await signed(req);
      return no('gone', 404);
    } catch (e) { console.error('api', e && e.code ? e.code : 'error'); return no('down', 503); }                                      // 不把錯誤內容吐給外面，紀錄裡也只留代碼
  };
}
