"use client";

import { VegaEmbed } from "react-vega";
import { TopLevelSpec } from "vega-lite";
import { Table } from "@apache-arrow/ts";

interface VegaLiteProps {
  spec: TopLevelSpec;
  data: Table | any[];
}

export const VegaLite: React.FC<VegaLiteProps> = ({ spec, data }) => {
  let values;
  if (data instanceof Table) {
    values = data.toArray().map((row) => row.toJSON());
  } else {
    values = data;
  }
  return <VegaEmbed spec={{ ...spec, data: { values } }} />;
};
