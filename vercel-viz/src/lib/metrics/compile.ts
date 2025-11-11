import { getMetrics, getDimensions, Measure, Dimension } from "./registry";

interface BuildQueryArgs {
  dataset: string;
  measures: string[];
  dimensions: string[];
  filters?: { [key: string]: string };
  timeGrain?: string;
}

export const buildQuery = ({
  dataset,
  measures,
  dimensions,
  filters,
}: BuildQueryArgs): string => {
  const allMetrics = getMetrics();
  const allDimensions = getDimensions();

  const selectedMeasures = allMetrics.filter((m) => measures.includes(m.name));
  const selectedDimensions = allDimensions.filter((d) =>
    dimensions.includes(d.name)
  );

  if (selectedMeasures.length === 0) {
    throw new Error("At least one measure must be selected");
  }

  const selectClauses = [
    ...selectedDimensions.map(
      (d) => `${d.expression} AS ${d.name}`
    ),
    ...selectedMeasures.map(
      (m) => `${m.expression} AS ${m.name}`
    ),
  ];

  const groupByClauses = selectedDimensions.map((d) => d.expression);

  let sql = `SELECT ${selectClauses.join(", ")} FROM ${dataset}`;

  if (filters) {
    const whereClauses = Object.entries(filters).map(
      ([key, value]) => `${key} = '${value}'`
    );
    sql += ` WHERE ${whereClauses.join(" AND ")}`;
  }

  if (groupByClauses.length > 0) {
    sql += ` GROUP BY ${groupByClauses.join(", ")}`;
  }

  return sql;
};
