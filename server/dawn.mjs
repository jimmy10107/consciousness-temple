// 清晨結算：拿昨天以前的石頭數，算出今天的世界長什麼樣。純計算，任何人都能拿公開資料重算一次。
// 一塊地要打開，三件事都要到齊：路鋪滿、東西做好、有人顧。缺一件就停在前一步。
export function dawn(world, rows, today) {
  const w = structuredClone(world), log = []; const count = Object.fromEntries(rows.map((r) => [r.district, r]));
  for (const d of w.districts) {
    if (d.state === 'open') continue; const r = count[d.id], paved = r ? Number(r.stones) >= Number(r.goal) : false, due = d.due && today >= d.due, built = !!(d.build || (d.plots && d.plots.length)), kept = Array.isArray(d.keepers) && d.keepers.length >= (d.needs || 1), was = d.state;
    d.state = !r && !due ? d.state : (paved || due) && built && kept ? 'open' : (paved || due) && built ? 'lamp' : 'road';
    if (due && !paved && d.state === 'open') d.byHand = today;                                       // 到了保底日還沒鋪滿：可以人工開，但要寫明
    if (was !== d.state) log.push({ day: today, id: d.id, from: was, to: d.state, byHand: d.byHand === today });
  }
  const g = count[w.road || 'grove']; w.stones = g ? Math.min(100, Math.floor(Number(g.stones) / Math.max(1, Number(g.goal)) * 100)) : w.stones; w.day = today; return { world: w, log };
}
// 給紀錄頁用的說法：少的時候不寫精確數字，也不造假
export const phrase = (n) => (n <= 0 ? '今天還沒有人放。路在這裡，明天也在。' : n < 10 ? '有人放了，不到十塊。' : `一共 ${Math.floor(n / 10) * 10} 多塊。`);
