import { getDb } from "./duckdbClient";
import { Table } from "@apache-arrow/ts";

export const runQueryLocal = async (sql: string): Promise<Table> => {
  const db = await getDb();
  const connection = await db.connect();
  const result = await connection.query(sql);
  await connection.close();
  return result;
};
