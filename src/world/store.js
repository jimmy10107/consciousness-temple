// 記在這台裝置上的東西：走過哪裡、自己蓋的地、放過的石頭。沒有文字、沒有身分，也不會送出去。
const KEY = 'yishi.world.1', blank = () => ({ lamps: [], seen: [], mine: '', guest: '', stones: [], ring: 0 });
const code = (s) => (typeof s === 'string' && /^[\w-]{0,11000}$/.test(s) ? s : '');
export function load() {
  const d = blank(); try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && typeof v === 'object') { d.lamps = (Array.isArray(v.lamps) ? v.lamps : []).filter((n) => Number.isInteger(n) && n >= 0 && n < 64).slice(0, 64); d.seen = (Array.isArray(v.seen) ? v.seen : []).filter((s) => typeof s === 'string' && /^[a-z]{1,16}$/.test(s)).slice(0, 64); d.mine = code(v.mine); d.guest = code(v.guest); d.stones = (Array.isArray(v.stones) ? v.stones : []).filter((s) => /^\d{4}-\d\d-\d\d$/.test(s)).slice(0, 100); d.ring = (v.ring | 0) & 4095; } } catch {}
  return d;
}
export function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch { return false; } }
export function wipe() { try { localStorage.removeItem(KEY); } catch {} return blank(); }
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
