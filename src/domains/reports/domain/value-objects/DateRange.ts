export type DateRange = Readonly<{ start: Date; end: Date }>;

export const createDateRange = (start: Date, end: Date): DateRange => {
  if (start > end) throw new Error("start > end");
  return { start, end };
};
