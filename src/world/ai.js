// 用自己的 AI 拼：給 AI 一份說明，貼回一份零件清單。這裡只認得零件名稱和數字，其他一律不理。
import { PARTS, SIZE, MAXP } from './core.js';
export function brief(core, wish) {                       // 給 AI 看的說明，由零件表產生，所以加了新零件也不會過期
  const list = PARTS.map((n, i) => { const d = core.def(i); return `${n}（${d.w}x${d.d}，高 ${d.h}）`; }).join('、');
  return `請幫我在一塊 ${SIZE}x${SIZE} 格的空地上蓋東西。\n\n我想要：${wish || '（在這裡寫你想要什麼）'}\n\n規則：\n1. 只回一段 JSON，不要別的字。格式：{"parts":[["零件名稱",x,z,y,方向], ...]}\n2. x 往東、z 往南，都是 0 到 ${SIZE - 1}，是零件佔的那塊的左上角。路在南邊，入口留在 z=${SIZE - 1} 的中間。\n3. y 是高度，一格 0.25 公尺，地面是 0，最高 47。同一格不能重疊。要疊上去，y 就填下面那件的 y 加上它的高。\n4. 方向是 0 到 3，每加 1 轉九十度。轉 1 或 3 的時候，寬和深對調。\n5. 最多 ${MAXP} 件，60 到 200 件最好看。\n6. 屋頂要有柱子或牆撐著。留一條寬一格以上、走得進去的路，頭上至少空 7 格高。\n\n零件（寬x深，高）：${list}\n\n例子，四根柱子撐一個小亭頂，中間一盞石燈：\n{"parts":[["木柱",10,10,0,0],["木柱",12,10,0,0],["木柱",10,12,0,0],["木柱",12,12,0,0],["小亭頂",10,10,8,0],["石燈",11,11,0,0]]}\n\n風格：清晨、安靜、台灣小廟旁邊的樣子。少一點，留白多一點。`;
}
// 回傳 { list, bad }；讀不懂回 null
export function read(text) {
  if (typeof text !== 'string' || text.length > 200000) return null; const a = text.indexOf('{'), b = text.lastIndexOf('}'); if (a < 0 || b <= a) return null; let j; try { j = JSON.parse(text.slice(a, b + 1)); } catch { return null; }
  if (!j || !Array.isArray(j.parts)) return null; const list = []; let bad = 0; const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
  for (const p of j.parts.slice(0, MAXP * 2)) { if (!Array.isArray(p)) { bad++; continue; } const t = PARTS.indexOf(p[0]), [, x, z, y = 0, r = 0] = p; if (t < 0 || !int(x, 0, SIZE - 1) || !int(z, 0, SIZE - 1) || !int(y, 0, 47) || !int(r, 0, 3)) { bad++; continue; } list.push([t, x, z, y, r]); }
  return { list, bad };
}
export function lay(plot, list) {                         // 由低到高放，放不下的跳過
  let bad = 0; plot.clear(); for (const [t, x, z, y, r] of [...list].sort((a, b) => a[3] - b[3])) if (plot.put(t, x, z, y, r, 1) < 0) bad++; return bad;
}
// 從 AI 回的那段裡挑出 JSON
export const cut = (text) => { if (typeof text !== 'string' || text.length > 200000) return null; const a = text.indexOf('{'), b = text.lastIndexOf('}'); if (a < 0 || b <= a) return null; try { return JSON.parse(text.slice(a, b + 1)); } catch { return null; } };
export const boardBrief = (want) => `請幫我設計一塊公用的留言板。別人會在上面填空，填好的句子大家都看得到。\n\n我想要：${want || '（在這裡寫你想要什麼板子）'}\n\n只回一段 JSON，不要別的字。格式：\n{"title":"板子的名字","say":"用 {0}、{1} 當空格的一句話","fields":[{"label":"第一格要填什麼","max":12},{"label":"第二格","pick":["選項一","選項二"]}],"act":"me"}\n\n規則：\n1. title 最多 8 個字。say 除了空格以外最多 30 個字。\n2. fields 1 到 3 格，順序對應 {0}、{1}、{2}，每格都要用到一次。label 最多 12 個字。\n3. max 是這格最多幾個字，1 到 24。要讓人用選的，就寫 pick，2 到 8 個選項，每個最多 8 個字。\n4. act 只能是這三個：me（別人可以按「我也是」）、swap（別人可以按「想跟他換」）、none（只看）。\n5. 不能要人留姓名、電話、帳號、地址，也不能問病情。\n6. 不要加別的欄位，不要寫程式。\n\n例子：\n{"title":"借書架","say":"我有{0}，可以借{1}","fields":[{"label":"書名","max":16},{"label":"多久","pick":["一週","一個月"]}],"act":"me"}`;
