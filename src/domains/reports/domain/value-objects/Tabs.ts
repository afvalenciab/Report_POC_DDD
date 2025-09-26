export type Tabs = Readonly<{ summary: boolean; detail: boolean }>;

export const TabsSummaryOnly: Tabs = Object.freeze({
  summary: true,
  detail: false,
});
export const TabsBoth: Tabs = Object.freeze({ summary: true, detail: true });
