"use client";

import { useState } from "react";
import { TopLevelSpec } from "vega-lite";

interface ExplainDrawerProps {
  sql: string;
  spec: TopLevelSpec;
  datasetHash: string;
}

export const ExplainDrawer: React.FC<ExplainDrawerProps> = ({
  sql,
  spec,
  datasetHash,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(!isOpen)} className="btn">
        {isOpen ? "Hide" : "Show"} Explain
      </button>
      {isOpen && (
        <div className="p-4 border rounded">
          <div>
            <h3 className="font-bold">SQL</h3>
            <pre>{sql}</pre>
          </div>
          <div>
            <h3 className="font-bold">Vega-Lite Spec</h3>
            <pre>{JSON.stringify(spec, null, 2)}</pre>
          </div>
          <div>
            <h3 className="font-bold">Dataset Hash</h3>
            <p>{datasetHash}</p>
          </div>
        </div>
      )}
    </div>
  );
};
