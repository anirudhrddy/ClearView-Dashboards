import { z } from "zod";
import metricsConfig from "@/../config/metrics.example.json";

const measureSchema = z.object({
  name: z.string(),
  label: z.string(),
  description: z.string(),
  type: z.literal("measure"),
  expression: z.string(),
});

const dimensionSchema = z.object({
  name: z.string(),
  label: z.string(),
  description: z.string(),
  type: z.literal("dimension"),
  expression: z.string(),
});

const metricsSchema = z.object({
  metrics: z.array(measureSchema),
  dimensions: z.array(dimensionSchema),
});

const validatedMetrics = metricsSchema.parse(metricsConfig);

export const getMetrics = () => validatedMetrics.metrics;
export const getDimensions = () => validatedMetrics.dimensions;

export type Measure = z.infer<typeof measureSchema>;
export type Dimension = z.infer<typeof dimensionSchema>;
