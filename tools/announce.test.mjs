// 公告程式的測試，全程用假的 Discord，不會真的發訊息。
//   node --test tools/announce.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validate, fresh, digest, send, main, testMessage } from './announce.mjs';

const HOOK = 'https://discord.com/api/webhooks/123456789/' + 'fake-token-for-tests_';
const item = (o = {}) => ({ id: 'skill-swap', name: '技能交換欄', by: '阿明', url: 'https://mindtemple.dazepool.com/swap', date: '2027-01-10', ...o });
const reply = (status, body = {}) => ({ status, ok: status >= 200 && status < 300, json: async () => body });
const fake = (...rs) => { const calls = []; const f = async (url, o) => { calls.push({ url, body: JSON.parse(o.body) }); const r = rs.shift(); if (r instanceof Error) throw r; return r; }; return { f, calls }; };
const tmp = (x) => { const p = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ann-')), 'u.json'); fs.writeFileSync(p, JSON.stringify(x)); return p; };

test('倉庫裡的清單格式正確', () => { validate(JSON.parse(fs.readFileSync(new URL('../community/updates.json', import.meta.url)))); });

test('多餘的欄位、外站網址、壞日期、重複 id 都擋下', () => {
  validate([item()]);
  for (const bad of [{ note: '有人觸發安全視窗' }, { url: 'https://evil.example/x' }, { url: 'https://mindtemple.dazepool.com@evil.example/' }, { url: 'http://mindtemple.dazepool.com/' }, { url: 'javascript:alert(1)' }, { url: 'https://mindtemple.dazepool.com/' + 'a'.repeat(120) }, { date: '2027-02-30' }, { date: '明天' }, { name: '' }, { name: '字'.repeat(41) }, { name: '一\n二' }, { id: 'A B' }])
    assert.throws(() => validate([item(bad)]), undefined, JSON.stringify(bad));
  assert.throws(() => validate([item(), item()]), /重複/);
  assert.throws(() => validate({}), /清單/);
});

test('只公告上次沒有的', () => {
  assert.deepEqual(fresh([item(), item({ id: 'b' })], [item()]).map((x) => x.id), ['b']);
  assert.deepEqual(fresh([item({ name: '改名了' })], [item()]), []);
});

test('名稱裡的標記和假連結不會生效', () => {
  const m = digest([item({ name: '@everyone [點我](x)', by: '**壞人**' })]);
  assert.deepEqual(m.allowed_mentions, { parse: [] });
  const d = m.embeds[0].description;
  assert.ok(d.includes('\\@everyone \\[點我\\]\\(x\\)'), d);
  assert.ok(d.includes('\\*\\*壞人\\*\\*'), d);
});

test('一次很多件也不超過 Discord 的長度上限', () => {
  const m = digest(Array.from({ length: 60 }, (_, i) => item({ id: 'x' + i, name: '*'.repeat(40), by: '_'.repeat(24), url: 'https://mindtemple.dazepool.com/' + 'a'.repeat(87) })));
  assert.ok(m.embeds[0].description.length <= 4096, String(m.embeds[0].description.length));
  assert.match(m.embeds[0].description, /還有 45 件/);
});

test('被限速會照 Discord 說的時間等，再送一次', async () => {
  const { f, calls } = fake(reply(429, { retry_after: 1.5 }), reply(200)); const waits = [];
  await send(testMessage(), HOOK, { fetch: f, wait: async (ms) => waits.push(ms) });
  assert.equal(calls.length, 2); assert.deepEqual(waits, [1750]);
});

test('失敗要報錯，而且不洩漏 webhook 網址', async () => {
  for (const [r, re] of [[reply(404), /失效/], [reply(401), /失效/], [reply(400), /拒收/], [reply(500), /拒收/], [new TypeError('fetch failed ' + HOOK), /連不上/]]) {
    const { f, calls } = fake(r);
    await assert.rejects(send(testMessage(), HOOK, { fetch: f }), (e) => re.test(e.message) && !e.message.includes('fake-token'));
    assert.equal(calls.length, 1);
  }
  await assert.rejects(send(testMessage(), '', {}), /還沒設定/);
  await assert.rejects(send(testMessage(), 'https://evil.example/api/webhooks/1/x', {}), (e) => /不是 Discord/.test(e.message) && !/evil/.test(e.message));
});

test('整段流程：沒有新東西不出聲，有新東西只發一則', async () => {
  const quiet = fake(), log = () => {};
  await main(['--since', tmp([item()])], {}, { file: tmp([item()]), fetch: quiet.f, log });
  assert.equal(quiet.calls.length, 0);
  const { f, calls } = fake(reply(200));
  await main(['--since', tmp([])], { DISCORD_WEBHOOK_URL: HOOK }, { file: tmp([item(), item({ id: 'b', name: '聲音坡' })]), fetch: f, log });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.embeds[0].title, '廟外多了 2 樣新東西');
  await assert.rejects(main(['--since', tmp([])], {}, { file: tmp([item()]), log }), /還沒設定/);
});
