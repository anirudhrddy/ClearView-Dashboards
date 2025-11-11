"use client";

import { useCallback } from "react";
import { registerCsv, getTableName } from "@/lib/datasets/loader";
import { runQueryLocal } from "@/lib/duckdb/exec";
import { Field } from "@apache-arrow/ts";
import { inferSchemaAndHash } from "@/lib/datasets/schemaInfer";

interface DataPickerProps {
  onDatasetLoaded: (
    tableName: string,
    schema: Field[],
    hash: string
  ) => void;
}

export const DataPicker: React.FC<DataPickerProps> = ({
  onDatasetLoaded,
}) => {
  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        const { schema: inferredSchema, hash } = await inferSchemaAndHash(file);
        const url = URL.createObjectURL(file);
        const tableName = await registerCsv(url);
        const schemaResult = await runQueryLocal(
          `PRAGMA table_info('${tableName}')`
        );
        const schema = schemaResult.toArray().map((row) => new Field(row.name, row.type));
        onDatasetLoaded(tableName, schema, hash);
      }
    },
    [onDatasetLoaded]
  );

  return (
    <div>
      <h2 className="text-lg font-bold">Data</h2>
      <input type="file" accept=".csv" onChange={handleFileChange} />
    </div>
  );
};
