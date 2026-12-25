// 每天清晨把「審過的新東西」整理成一則，發到 Discord。
//   node tools/announce.mjs --check           只檢查 community/updates.json 的格式
//   node tools/announce.mjs --test            發一則測試訊息
//   node tools/announce.mjs --since old.json  發 old.json 裡沒有的新項目
// webhook 網址只從環境變數 DISCORD_WEBHOOK_URL 讀，不寫進檔案，也不印出來。
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const SITE = 'https://mindtemple.dazepool.com';
const FILE = new URL('../community/updates.json', import.meta.url);
const FIELDS = ['id', 'name', 'by', 'url', 'date'];       // 公告只能有這五欄（驗收 O-03）
const HOOK = /^https:\/\/(?:(?:ptb|canary)\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/;
const MAX_LIST = 15;

const len = (s) => [...s].length;

// 多一欄、少一欄、網址不是自己的站，都直接擋下
export function validate(list) {
  if (!Array.isArray(list)) throw new Error('updates.json 必須是清單');
  const seen = new Set();
  list.forEach((x, i) => {
    const at = `第 ${i + 1} 筆`;
    if (!x || typeof x !== 'object' || Array.isArray(x)) throw new Error(`${at}：格式不對`);
    const extra = Object.keys(x).filter((k) => !FIELDS.includes(k));
    if (extra.length) throw new Error(`${at}：不能有這些欄位：${extra.join('、')}`);
    for (const k of FIELDS) if (typeof x[k] !== 'string' || !x[k].trim()) throw new Error(`${at}：缺 ${k}`);
    if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(x.id)) throw new Error(`${at}：id 只能用小寫英文、數字、連字號`);
    if (seen.has(x.id)) throw new Error(`${at}：id 重複（${x.id}）`);
    seen.add(x.id);
    if (len(x.name) > 40) throw new Error(`${at}：名稱超過 40 個字`);
    if (len(x.by) > 24) throw new Error(`${at}：筆名超過 24 個字`);
    if (/[\u0000-\u001f\u007f]/.test(x.name + x.by)) throw new Error(`${at}：名稱或筆名有換行或控制字元`);
    let u;
    try { u = new URL(x.url); } catch { throw new Error(`${at}：網址不對`); }
    if (u.href.length > 120) throw new Error(`${at}：網址超過 120 個字元`);
    if (u.origin !== SITE || u.username || u.password) throw new Error(`${at}：網址只能是 ${SITE} 底下的頁面`);
    const d = new Date(x.date + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(x.date) || Number.isNaN(+d) || d.toISOString().slice(0, 10) !== x.date) throw new Error(`${at}：日期要寫成 2026-12-25`);
  });
  return list;
}

export function fresh(now, old) {
  const had = new Set(old.map((x) => x.id));
  return now.filter((x) => !had.has(x.id));
}

// 名稱是別人取的，先拿掉 Discord 的格式符號，免得被拿來做假連結或標記人
const plain = (s) => s.replace(/[\\*_~`|>#[\]()<@:-]/g, (c) => '\\' + c);

const base = (embed) => ({ username: '意識廟', allowed_mentions: { parse: [] }, embeds: [{ color: 0xb08d57, ...embed }] });

export function digest(items) {
  const lines = items.slice(0, MAX_LIST).map((x) => `**${plain(x.name)}**　${plain(x.by)}\n${new URL(x.url).href}`);
  if (items.length > MAX_LIST) lines.push(`還有 ${items.length - MAX_LIST} 件，到廟外看看：${SITE}`);
  return base({ title: items.length === 1 ? '廟外多了一樣新東西' : `廟外多了 ${items.length} 樣新東西`, description: lines.join('\n\n') });
}

export const testMessage = () => base({ title: '接好了', description: '這是測試訊息。之後有新東西通過審核，每天清晨會在這裡說一次；沒有新東西就不出聲。' });

export async function send(body, hook, { fetch: f = fetch, wait = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  if (!hook) throw new Error('還沒設定 DISCORD_WEBHOOK_URL');
  if (!HOOK.test(hook)) throw new Error('DISCORD_WEBHOOK_URL 不是 Discord 的 webhook 網址');
  for (let n = 1; ; n++) {
    let r;
    // 連線錯誤的原文可能帶著網址，所以只報種類。也不自動重送，免得同一則發兩次
    try { r = await f(hook + '?wait=true', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) }); }
    catch (e) { throw new Error(`連不上 Discord（${e?.name || 'Error'}）`); }
    if (r.ok) return;
    if (r.status === 429 && n < 4) {
      const s = Number((await r.json().catch(() => ({}))).retry_after) || 5;
      if (s <= 120) { await wait(s * 1000 + 250); continue; }
    }
    if (r.status === 401 || r.status === 404) throw new Error(`webhook 已經失效（${r.status}），請在 Discord 重新建立一個`);
    throw new Error(`Discord 拒收（${r.status}）`);
  }
}

export async function main(argv, env, io = {}) {
  const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
  const log = io.log || console.log;
  const now = validate(read(io.file || FILE));
  if (argv[0] === '--check') return log(`格式沒問題，共 ${now.length} 筆`);
  if (argv[0] === '--test') { await send(testMessage(), env.DISCORD_WEBHOOK_URL, io); return log('測試訊息已送出'); }
  if (argv[0] !== '--since' || !argv[1]) throw new Error('用法：--check、--test 或 --since 舊檔');
  const items = fresh(now, read(argv[1]));
  if (!items.length) return log('沒有新東西，不發');
  await send(digest(items), env.DISCORD_WEBHOOK_URL, io);
  log(`已公告 ${items.length} 件：${items.map((x) => x.id).join('、')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2), process.env).catch((e) => { console.error(e.message); process.exit(1); });
}
