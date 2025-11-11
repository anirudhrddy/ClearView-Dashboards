import { Table } from "@apache-arrow/ts";

export const inferSchemaAndHash = async (
  file: File
): Promise<{ schema: any; hash: string }> => {
  const buffer = await file.slice(0, 1024 * 10).arrayBuffer();
  const table = Table.from(new Uint8Array(buffer));
  const schema = table.schema.fields.map((field) => ({
    name: field.name,
    type: field.type.toString(),
  }));

  const textEncoder = new TextEncoder();
  const data = new Uint8Array([
    ...textEncoder.encode(file.name),
    ...textEncoder.encode(file.size.toString()),
    ...textEncoder.encode(JSON.stringify(schema)),
    ...new Uint8Array(buffer),
  ]);

  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return { schema, hash: hashHex };
};
