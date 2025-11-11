import { TopLevelSpec } from "vega-lite";

export interface SpecBuilderArgs {
  x: string;
  y: string;
  color?: string;
  mark: "bar" | "line" | "point";
  aggregate?: "sum" | "mean" | "count";
}

export const buildSpec = ({
  x,
  y,
  color,
  mark,
  aggregate,
}: SpecBuilderArgs): TopLevelSpec => {
  const spec: TopLevelSpec = {
    $schema: "https://vega.github.io/schema/vega-lite/v5.json",
    mark: { type: mark },
    encoding: {
      x: { field: x, type: "ordinal" },
      y: { field: y, type: "quantitative", aggregate },
    },
  };

  if (color) {
    spec.encoding!.color = { field: color, type: "nominal" };
  }

  return spec;
};
