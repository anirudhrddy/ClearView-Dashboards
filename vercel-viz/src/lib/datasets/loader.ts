import { getDb } from "./duckdbClient";

export const getTableName = (url: string) => {
  return url.split("/").pop()?.split(".")[0] || "my_table";
};

export const registerCsv = async (url: string) => {
  const db = await getDb();
  const tableName = getTableName(url);

  await db.registerFileURL(
    tableName,
    url,
    duckdb.DuckDBDataProtocol.HTTP,
    false
  );

  return tableName;
};
