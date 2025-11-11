"use client";

import { getMetrics, Measure } from "@/lib/metrics/registry";
import { useState, useEffect } from "react";

interface MetricPanelProps {
  onMetricChange: (metric: Measure) => void;
}

export const MetricPanel: React.FC<MetricPanelProps> = ({
  onMetricChange,
}) => {
  const [metrics, setMetrics] = useState<Measure[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<Measure | null>(null);

  useEffect(() => {
    setMetrics(getMetrics());
  }, []);

  const handleMetricChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const metric = metrics.find((m) => m.name === e.target.value);
    if (metric) {
      setSelectedMetric(metric);
      onMetricChange(metric);
    }
  };

  return (
    <div>
      <h2 className="text-lg font-bold">Metrics</h2>
      <select onChange={handleMetricChange}>
        <option value="">Select a metric</option>
        {metrics.map((metric) => (
          <option key={metric.name} value={metric.name}>
            {metric.label}
          </option>
        ))}
      </select>
    </div>
  );
};
