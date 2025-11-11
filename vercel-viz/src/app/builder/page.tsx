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
import { lttb } from "@/lib/viz/downsample";

export default function BuilderPage() {
  const [tableName, setTableName] = useState<string | null>(null);
  const [schema, setSchema] = useState<Field[]>([]);
  const [specArgs, setSpecArgs] = useState<SpecBuilderArgs | null>(null);
  const [data, setData] = useState<Table | any[] | null>(null);
  const [sql, setSql] = useState<string>("");
  const [spec, setSpec] = useState<TopLevelSpec | null>(null);
  const [datasetHash, setDatasetHash] = useState<string>("");

  const handleDatasetLoaded = (
    tableName: string,
    schema: Field[],
    hash: string
  ) => {
    setTableName(tableName);
    setSchema(schema);
    setDatasetHash(hash);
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

      if (newData.numRows > 50000) {
        const xCol = newData.getChild(newSpecArgs.x);
        const yCol = newData.getChild(newSpecArgs.y);

        if (xCol && yCol) {
          const originalData: [number, number][] = [];
          for (let i = 0; i < newData.numRows; i++) {
            const xVal = xCol.get(i);
            const yVal = yCol.get(i);
            const xNum = xVal instanceof Date ? xVal.getTime() : Number(xVal);
            if (xVal !== null && yVal !== null) {
              originalData.push([xNum, Number(yVal)]);
            }
          }

          const downsampledRaw = lttb(originalData, 50000);

          const downsampledForVega = downsampledRaw.map((p) => ({
            [newSpecArgs.x]: new Date(p[0]),
            [newSpecArgs.y]: p[1],
          }));
          setData(downsampledForVega);
        } else {
          setData(newData);
        }
      } else {
        setData(newData);
      }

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
          <ExplainDrawer sql={sql} spec={spec} datasetHash={datasetHash} />
        )}
      </div>
    </div>
  );
}
