import fs from 'node:fs';
import pg from 'pg';

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

const schema = fs.readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8');
export const migrate = () => pool.query(schema);
