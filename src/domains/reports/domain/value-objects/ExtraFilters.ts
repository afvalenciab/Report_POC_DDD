export type FilterDef = Readonly<{
  key: string; // e.g.: "brandId" | "categoryId"
  label: string; // "Brand" | "Category"
  kind: "multi" | "single" | "text" | "number" | "date" | "time";
  options?: Array<{ value: string; label: string }>;
  required?: boolean;
}>;

export type ExtraFilters = Readonly<{
  schema: FilterDef[]; // dynamic, configurable definition
  values: Record<string, any>; // { brandId: ['x','y'], categoryId: 'c-1' ... }
}>;

export const createExtraFilters = (
  schema: FilterDef[],
  values: Record<string, any>
): ExtraFilters => {
  // Basic validation: respects required and simple types
  schema.forEach((def) => {
    if (def.required && (values[def.key] == null || values[def.key] === ""))
      throw new Error(`Missing required filter: ${def.key}`);
  });
  return { schema, values };
};
