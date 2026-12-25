// 別人看得到的字，先過這裡。畫面和伺服器用同一份。只管「能不能送」，好不好由顧廟的人看。
const HIDE = /[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u2028-\u202f\u205f-\u206f\u2800\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff0-\uffff\u{1d173}-\u{1d17a}\u{e0000}-\u{e0fff}]/u;   // 看不見的字、改方向的字
const half = (s) => s.normalize('NFKC').toLowerCase(), DIG = { 零: 0, 〇: 0, 一: 1, 二: 2, 兩: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
// 聯絡方式：網址、信箱、電話、各種帳號。這裡不讓陌生人私下找到彼此
export function contact(s) { const h = half(s), d = h.replace(/[零〇一二兩三四五六七八九]/g, (c) => DIG[c]).replace(/[\s.\-–—_()·・、,，+]/g, ''); return /https?:|www\.|:\/\/|[\w-]\.(com|net|org|tw|cn|io|gg|me|cc|co|app|link|ly|xyz|tv|be)\b/.test(h) || /@|＠/.test(h) || /\d{6,}/.test(d) || /(^|[^a-z])(line|ig|fb|telegram|whatsapp|wechat|discord|dc|tg|threads)\s*([:：]|id|帳號|是|[a-z_.]*\d)/.test(h) || /加賴|加\s*line|賴的?id|微信|私訊|私我|加我好友|打給我|手機號/.test(h); }
export function tidy(v, max) { if (typeof v !== 'string') return { why: 'bad' }; const s = v.normalize('NFC').replace(/[ \u3000]+/g, ' ').trim(), n = [...s].length; if (!n) return { why: 'empty' }; if (HIDE.test(s) || /[<>{}\\]/.test(s) || /\p{M}{3,}/u.test(s)) return { why: 'bad' }; if (n > max) return { why: 'long', over: n - max }; if (contact(s)) return { why: 'contact' }; return { s }; }
// 一塊板子的說明檔。大家的 AI 拼出來的也走這裡：只有字和數字，沒有程式
const KEYS = ['title', 'say', 'fields', 'act'];
export function readDef(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d) || Object.keys(d).some((k) => !KEYS.includes(k)) || !Array.isArray(d.fields) || d.fields.length < 1 || d.fields.length > 3 || !['swap', 'me', 'none'].includes(d.act)) return null;
  const t = tidy(d.title, 8), fields = []; if (!t.s || typeof d.say !== 'string') return null;
  for (const f of d.fields) { if (!f || typeof f !== 'object' || Object.keys(f).some((k) => !['label', 'max', 'pick'].includes(k))) return null; const l = tidy(f.label, 12); if (!l.s || !Number.isInteger(f.max ?? 12) || (f.max ?? 12) < 1 || (f.max ?? 12) > 24) return null; const o = { label: l.s, max: f.max ?? 12 }; if (f.pick !== undefined) { if (!Array.isArray(f.pick) || f.pick.length < 2 || f.pick.length > 8) return null; o.pick = []; for (const p of f.pick) { const q = tidy(p, 8); if (!q.s) return null; o.pick.push(q.s); } o.max = 8; } fields.push(o); }
  const say = d.say.normalize('NFC').trim(), bare = say.replace(/\{([0-2])\}/g, ''), used = [...say.matchAll(/\{([0-2])\}/g)].map((m) => +m[1]); if (bare && !tidy(bare, 30).s) return null; if (used.length !== fields.length || new Set(used).size !== used.length || used.some((i) => i >= fields.length)) return null;
  return { title: t.s, say, fields, act: d.act };
}
export const line = (def, f) => def.say.replace(/\{(\d)\}/g, (m, i) => f[+i] ?? '');
// 鑰匙的指紋換成好記的名字：同一把鑰匙永遠是同一個名字，不用取、也不能改成別人的
const A = '晨霧竹石苔雨溪稻松月露燈瓦葉雲泥風茶星橋井鐘木蘆梅螢穗磚沙渡籬埕', B = '影聲痕徑光紋畔色音根枝簷邊心間語步岸香角底梢泉窗階塘坡野靜明白青';
export const nameOf = (id) => { const v = [...String(id).slice(0, 4)].reduce((a, c) => a * 32 + 'abcdefghijklmnopqrstuvwxyz234567'.indexOf(c), 0); return A[v & 31] + B[(v >> 5) & 31] + '・' + (1 + ((v >> 10) % 999)); };
// 換技能說好了，兩邊看到同一個暗號
export const secret = (card, who) => { let h = 2166136261; for (const c of card + who) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return A[h & 31] + A[(h >> 5) & 31] + B[(h >> 10) & 31] + B[(h >> 15) & 31]; };
