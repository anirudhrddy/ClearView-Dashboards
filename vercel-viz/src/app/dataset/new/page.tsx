"use client";

import { useState, useCallback } from "react";
import { Table } from "@apache-arrow/ts";
import { registerCsv, getTableName } from "@/lib/datasets/loader";
import { runQueryLocal } from "@/lib/duckdb/exec";

export default function NewDatasetPage() {
  const [table, setTable] = useState<Table | null>(null);
  const [tableName, setTableName] = useState<string | null>(null);

  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        const name = await registerCsv(url);
        setTableName(name);
        const result = await runQueryLocal(`SELECT * FROM ${name} LIMIT 100`);
        setTable(result);
      }
    },
    []
  );

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">New Dataset</h1>
      <input
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="mb-4"
      />
      {tableName && <p>Loaded table: {tableName}</p>}
      {table && (
        <table className="table-auto w-full">
          <thead>
            <tr>
              {table.schema.fields.map((field) => (
                <th key={field.name} className="px-4 py-2">
                  {field.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.toArray().map((row, i) => (
              <tr key={i}>
                {row.map((cell: any, j: number) => (
                  <td key={j} className="border px-4 py-2">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
