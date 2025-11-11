"use client";

import { useState } from "react";
import { Table, Field } from "@apache-arrow/ts";
import { DataPicker } from "@/components/builder/DataPicker";
import { EncodingPanel } from "@/components/builder/EncodingPanel";
import { TransformPanel } from "@/components/builder/TransformPanel";
import { MetricPanel } from "@/components/builder/MetricPanel";
import { VegaLite } from "@/components/charts/VegaLite";
import { ExplainDrawer } from "@/components/ExplainDrawer";
import { buildQuery } from "@/lib/metrics/compile";
import { buildSpec, SpecBuilderArgs } from "@/lib/viz/specBuilder";
import { runQueryLocal } from "@/lib/duckdb/exec";
import { TopLevelSpec } from "vega-lite";

export default function BuilderPage() {
  const [tableName, setTableName] = useState<string | null>(null);
  const [schema, setSchema] = useState<Field[]>([]);
  const [specArgs, setSpecArgs] = useState<SpecBuilderArgs | null>(null);
  const [data, setData] = useState<Table | null>(null);
  const [sql, setSql] = useState<string>("");
  const [spec, setSpec] = useState<TopLevelSpec | null>(null);

  const handleDatasetLoaded = (tableName: string, schema: Field[]) => {
    setTableName(tableName);
    setSchema(schema);
  };

  const handleSpecChange = async (newSpecArgs: SpecBuilderArgs) => {
    setSpecArgs(newSpecArgs);
    if (tableName) {
      const newSql = buildQuery({
        dataset: tableName,
        measures: [newSpecArgs.y],
        dimensions: [newSpecArgs.x],
      });
      setSql(newSql);
      const newData = await runQueryLocal(newSql);
      setData(newData);
      const newSpec = buildSpec(newSpecArgs);
      setSpec(newSpec);
    }
  };

  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      <div className="col-span-1">
        <DataPicker onDatasetLoaded={handleDatasetLoaded} />
        {schema.length > 0 && (
          <>
            <EncodingPanel schema={schema} onSpecChange={handleSpecChange} />
            <TransformPanel onFilterChange={() => {}} />
            <MetricPanel onMetricChange={() => {}} />
          </>
        )}
      </div>
      <div className="col-span-3">
        {data && spec && <VegaLite data={data} spec={spec} />}
        {sql && spec && (
          <ExplainDrawer sql={sql} spec={spec} datasetHash="" />
        )}
      </div>
    </div>
  );
}
