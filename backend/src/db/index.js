import { env } from "../config/env.js";
import pg from "pg";

const pool = new pg.Pool({
  host: env.databaseHost,
  port: Number(env.databasePort),
  user: env.databaseUser,
  password: env.databasePassword,
  database: env.databaseName,
});

export const query = (text, params) => pool.query(text, params);

export async function withTransaction(callback) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const res = await callback(client);
    await client.query("COMMIT");
    return res;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
