// SYNTHETIC FIXTURE
import { Pool } from 'pg';
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = { query: (sql: string, params: unknown[] = []) => pool.query(sql, params).then(r => r.rows) };
