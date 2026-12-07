import "server-only";
import { Pool, types } from "pg";

// Postgres connection pool to the AWS RDS database, dates come back as YYYY-MM-DD strings

types.setTypeParser(1082, (value) => value);

const globalPool = globalThis as unknown as { pool?: Pool };

export const db =
  globalPool.pool ??
  (globalPool.pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === "off" ? false : { rejectUnauthorized: false },
    max: 5,
  }));
