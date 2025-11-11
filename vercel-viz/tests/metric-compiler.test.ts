import { buildQuery } from "@/lib/metrics/compile";
import { getMetrics, getDimensions } from "@/lib/metrics/registry";

jest.mock("@/lib/metrics/registry", () => ({
  getMetrics: () => [
    { name: "total_sales", expression: "SUM(sales)" },
    { name: "users", expression: "COUNT(DISTINCT user_id)" },
  ],
  getDimensions: () => [
    { name: "product", expression: "product" },
    { name: "region", expression: "region" },
  ],
}));

describe("buildQuery", () => {
  it("should generate a simple query", () => {
    const sql = buildQuery({
      dataset: "sales",
      measures: ["total_sales"],
      dimensions: ["product"],
    });
    expect(sql).toBe(
      "SELECT product AS product, SUM(sales) AS total_sales FROM sales GROUP BY product"
    );
  });

  it("should generate a query with a filter", () => {
    const sql = buildQuery({
      dataset: "sales",
      measures: ["total_sales"],
      dimensions: ["product"],
      filters: { region: "US" },
    });
    expect(sql).toBe(
      "SELECT product AS product, SUM(sales) AS total_sales FROM sales WHERE region = 'US' GROUP BY product"
    );
  });
});
