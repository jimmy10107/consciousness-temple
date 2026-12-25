// Supabase Edge Function 的入口。資料庫網址是平台自己給的（SUPABASE_DB_URL），不用另外放任何密鑰。
// 部署前先打包：node server/bundle.mjs，會得到 server/out/temple.js。verify_jwt 要關掉，因為我們自己驗每一封信的簽章。
import postgres from 'npm:postgres@3.4.7';
import { createApi } from './api.mjs';
const env = (k: string) => (globalThis as any).Deno.env.get(k), sql = postgres(env('TEMPLE_DB_URL') || env('SUPABASE_DB_URL'), { max: 1, idle_timeout: 10, connect_timeout: 8, prepare: false, connection: { role: 'temple_api', statement_timeout: 4000 } as any });
const FN = /^[a-z_]{2,24}$/;
// 這個資料庫還放著別的東西：確認自己真的只有最小的權限，不是就不服務
let safe: Promise<boolean> | null = null; const check = () => (safe ??= sql`select current_user as u`.then((r: any) => r[0].u === 'temple_api').catch(() => { safe = null; return false; }));
const q = async (name: string, args: any[]) => { if (!FN.test(name)) throw new Error('name'); if (!(await check())) throw Object.assign(new Error('role'), { code: 'ROLE' }); const r = await sql.unsafe(`select temple.${name}(${args.map((_, i) => '$' + (i + 1)).join(',')}) as v`, args); return r[0].v; };
const handle = createApi({ q, keep: 10, origins: (env('TEMPLE_ORIGINS') || 'https://mindtemple.dazepool.com,https://consciousness-temple-git-open-world-jimmy10107s-projects.vercel.app').split(',') });
(globalThis as any).Deno.serve({ port: +(env('PORT') || 8000) }, handle);
