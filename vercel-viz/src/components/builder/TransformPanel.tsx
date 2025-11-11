"use client";

import { useState } from "react";

interface TransformPanelProps {
  onFilterChange: (filters: { [key: string]: string[] }) => void;
}

export const TransformPanel: React.FC<TransformPanelProps> = ({
  onFilterChange,
}) => {
  const [filters, setFilters] = useState<{ [key: string]: string[] }>({});

  const handleFilterChange = (field: string, values: string) => {
    const newFilters = { ...filters, [field]: values.split(",") };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div>
      <h2 className="text-lg font-bold">Transforms</h2>
      {/* Add filter controls here */}
    </div>
  );
};
