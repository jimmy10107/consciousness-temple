// 和伺服器說話。這台裝置有一把自己的鑰匙：第一次要送東西的時候才做，送出去的每一樣都簽名。
// 沒有帳號、沒有密碼。鑰匙不見就回不去原本的身分，所以可以自己抄一份備份。
import { trial } from './trial.js';
// 平常什麼 cookie 都不帶。只有 Vercel 的預覽網址要帶，不然會被它的登入保護擋下
const COOKIE = /\.vercel\.app$/.test(globalThis.location?.hostname || '') ? 'same-origin' : 'omit';
const KEY = 'yishi.key.1', S = () => crypto.subtle, enc = new TextEncoder(), ALG = { name: 'ECDSA', namedCurve: 'P-256' };
const b64 = (u8) => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), un64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const b32 = (u8) => { let v = 0, n = 0, s = ''; for (const b of u8) { v = (v << 8) | b; n += 8; while (n >= 5) { s += 'abcdefghijklmnopqrstuvwxyz234567'[(v >> (n - 5)) & 31]; n -= 5; } v &= 255; } return s; };
export function createNet({ base = '/api', origin = globalThis.location?.origin, store = globalThis.localStorage, fetch: go = (...a) => fetch(...a), demo } = {}) {
  let me = null, skew = 0, saved = true; const n = { get id() { return me && me.id; }, get saved() { return saved; } };
  const off = { ok: false, why: 'off' };
  async function http(path, init) { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); try { const r = await go(base + path, { credentials: COOKIE, cache: 'no-store', referrerPolicy: 'no-referrer', redirect: 'error', ...init, signal: c.signal }); const v = await r.json(); return v && typeof v.ok === 'boolean' ? v : off; } catch { return off; } finally { clearTimeout(t); } }
  async function use(x, y, d) { const jwk = { kty: 'EC', crv: 'P-256', x, y, d }, sk = await S().importKey('jwk', jwk, ALG, false, ['sign']), pub = new Uint8Array(65); pub[0] = 4; pub.set(un64(x), 1); pub.set(un64(y), 33); return { sk, k: b64(pub), id: b32(new Uint8Array(await S().digest('SHA-256', pub)).subarray(0, 10)), text: `${x}.${y}.${d}` }; }
  const parse = (s) => /^([\w-]{43})\.([\w-]{43})\.([\w-]{43})$/.exec((s || '').trim()), keep = () => { try { store.setItem(KEY, me.text); saved = true; } catch { saved = false; } };
  // 有就拿出來；make 才會做新的
  n.key = async (make) => { if (me) return me.id; let t = null; try { t = store.getItem(KEY); } catch {} const m = parse(t); if (m) try { me = await use(m[1], m[2], m[3]); return me.id; } catch {} if (!make) return null; const j = await S().exportKey('jwk', (await S().generateKey(ALG, true, ['sign'])).privateKey); me = await use(j.x, j.y, j.d); keep(); return me.id; };
  n.backup = () => me && me.text; n.restore = async (s) => { const m = parse(s); if (!m) return false; try { const t = await use(m[1], m[2], m[3]), probe = enc.encode('yishi'), sig = await S().sign({ name: 'ECDSA', hash: 'SHA-256' }, t.sk, probe), pk = await S().importKey('raw', un64(t.k), ALG, false, ['verify']); if (!await S().verify({ name: 'ECDSA', hash: 'SHA-256' }, pk, sig, probe)) return false; me = t; keep(); return true; } catch { return false; } };
  n.lose = () => { me = null; try { store.removeItem(KEY); } catch {} };
  // 自己剛送過東西，就跳過 CDN 那幾秒的舊資料
  let wrote = 0; n.get = (path) => http(Date.now() - wrote < 6e4 ? path + (path.includes('?') ? '&' : '?') + 'v=' + wrote : path); n.post = (path, v) => http(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
  n.envelope = async (a, v) => { const b = JSON.stringify({ a, t: Date.now() + skew, n: b64(crypto.getRandomValues(new Uint8Array(15))), o: origin, v }); return { k: me.k, s: b64(new Uint8Array(await S().sign({ name: 'ECDSA', hash: 'SHA-256' }, me.sk, enc.encode(b)))), b }; };
  n.do = async (a, v = {}) => { try { await n.key(true); } catch { return off; } let r = await n.post('/do', await n.envelope(a, v)); if (r.why === 'time' && Number.isFinite(r.now)) { skew = r.now - Date.now(); r = await n.post('/do', await n.envelope(a, v)); } if (r.ok && a !== 'me' && a !== 'queue') wrote = Date.now(); return r; };
  return __PREVIEW__ ? trial(n, demo) : n;
}
