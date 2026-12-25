// 給本機測試和自己架的人用：接一個普通的 Postgres。連上之後就換成權限最小的角色。
import pg from 'pg';
const FN = /^[a-z_]{2,24}$/;
export function connect(url, { day } = {}) {
  const pool = new pg.Pool({ connectionString: url, max: 8, options: `-c role=temple_api -c statement_timeout=4000${day ? ` -c temple.day=${day}` : ''}` });
  const q = async (name, args) => { if (!FN.test(name)) throw new Error('name'); const r = await pool.query(`select temple.${name}(${args.map((_, i) => '$' + (i + 1)).join(',')}) as v`, args.map((a) => (a instanceof Uint8Array ? Buffer.from(a) : a))); return r.rows[0].v; };
  return { q, end: () => pool.end(), pool };
}
