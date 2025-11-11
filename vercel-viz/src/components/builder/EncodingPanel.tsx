"use client";

import { useState, useEffect } from "react";
import { Field } from "@apache-arrow/ts";
import { useDrag, useDrop, DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { SpecBuilderArgs } from "@/lib/viz/specBuilder";

interface EncodingPanelProps {
  schema: Field[];
  onSpecChange: (spec: SpecBuilderArgs) => void;
}

const ItemTypes = {
  FIELD: "field",
};

const FieldPill: React.FC<{ field: Field }> = ({ field }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.FIELD,
    item: { field },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`p-2 border rounded ${isDragging ? "opacity-50" : ""}`}
    >
      {field.name}
    </div>
  );
};

const EncodingChannel: React.FC<{
  name: string;
  onDrop: (field: Field) => void;
  children?: React.ReactNode;
}> = ({ name, onDrop, children }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.FIELD,
    drop: (item: { field: Field }) => onDrop(item.field),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`p-4 border rounded ${isOver ? "bg-gray-200" : ""}`}
    >
      <h3 className="font-bold">{name}</h3>
      {children}
    </div>
  );
};

export const EncodingPanel: React.FC<EncodingPanelProps> = ({
  schema,
  onSpecChange,
}) => {
  const [x, setX] = useState<Field | null>(null);
  const [y, setY] = useState<Field | null>(null);
  const [color, setColor] = useState<Field | null>(null);
  const [mark, setMark] = useState<"bar" | "line" | "point">("bar");
  const [aggregate, setAggregate] = useState<"sum" | "mean" | "count">(
    "sum"
  );

  useEffect(() => {
    if (x && y) {
      onSpecChange({
        x: x.name,
        y: y.name,
        color: color?.name,
        mark,
        aggregate,
      });
    }
  }, [x, y, color, mark, aggregate, onSpecChange]);

  return (
    <DndProvider backend={HTML5Backend}>
      <div>
        <h2 className="text-lg font-bold">Fields</h2>
        <div className="flex space-x-2">
          {schema.map((field) => (
            <FieldPill key={field.name} field={field} />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <EncodingChannel name="X" onDrop={setX}>
            {x && <FieldPill field={x} />}
          </EncodingChannel>
          <EncodingChannel name="Y" onDrop={setY}>
            {y && <FieldPill field={y} />}
          </EncodingChannel>
          <EncodingChannel name="Color" onDrop={setColor}>
            {color && <FieldPill field={color} />}
          </EncodingChannel>
        </div>
        <div className="mt-4">
          <label>Mark Type</label>
          <select value={mark} onChange={(e) => setMark(e.target.value as any)}>
            <option value="bar">Bar</option>
            <option value="line">Line</option>
            <option value="point">Point</option>
          </select>
        </div>
        <div className="mt-4">
          <label>Aggregation</label>
          <select
            value={aggregate}
            onChange={(e) => setAggregate(e.target.value as any)}
          >
            <option value="sum">Sum</option>
            <option value="mean">Mean</option>
            <option value="count">Count</option>
          </select>
        </div>
      </div>
    </DndProvider>
  );
};
