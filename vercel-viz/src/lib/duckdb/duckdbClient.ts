import * as duckdb from "@duckdb/duckdb-wasm";

let db: duckdb.AsyncDuckDB;

export const getDb = async () => {
  if (db) {
    return db;
  }

  const logger = new duckdb.ConsoleLogger();
  const worker = new Worker("/lib/duckdb-browser-mvp.worker.js");
  const bundle = {
    mainModule: "/lib/duckdb-mvp.wasm",
    pthreadWorker: "/lib/duckdb-browser-mvp.pthread.worker.js",
  };

  db = new duckdb.AsyncDuckDB(logger, worker);
  await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
  return db;
};
