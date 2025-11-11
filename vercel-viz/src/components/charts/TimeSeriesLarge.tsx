"use client";

import { useState, useEffect } from "react";
import { Vega } from "react-vega";
import { TopLevelSpec } from "vega-lite";

const spec: TopLevelSpec = {
  $schema: "https://vega.github.io/schema/vega-lite/v5.json",
  data: { name: "values" },
  mark: "line",
  encoding: {
    x: { field: "time", type: "temporal", title: "Time" },
    y: { field: "value", type: "quantitative", title: "Value" },
  },
};

export const TimeSeriesLarge = () => {
  const [data, setData] = useState<{ time: string; value: number }[]>([]);

  useEffect(() => {
    const eventSource = new EventSource("/api/stream");
    eventSource.onmessage = (event) => {
      const newData = JSON.parse(event.data);
      setData((prevData) => [...prevData, newData].slice(-60));
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return <Vega spec={spec} data={{ values: data }} />;
};
