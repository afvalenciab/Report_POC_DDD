type FiltersResponse = {
  filters: Array<{
    key: string;
    label: string;
    kind: string;
    options?: any[];
    required?: boolean;
  }>;
};
type SummaryResponse = { rows: any[] };
type DetailResponse = { rows: any[] };

export const FakeReportsApiClient = {
  getFilters: async (path: string): Promise<FiltersResponse> => {
    if (path.includes("/sales/"))
      return {
        filters: [
          {
            key: "brandId",
            label: "Brand",
            kind: "multi",
            options: [{ value: "b1", label: "Brand 1" }],
          },
          {
            key: "categoryId",
            label: "Category",
            kind: "single",
            options: [{ value: "c1", label: "Cat 1" }],
          },
        ],
      };
    return { filters: [] };
  },
  getSummary: async (): Promise<SummaryResponse> => ({
    rows: [
      { metric: "total_sales", value: 12345 },
      { metric: "orders", value: 321 },
    ],
  }),
  getDetail: async (): Promise<DetailResponse> => ({
    rows: [
      { id: "p1", name: "Product A", qty: 10, revenue: 250 },
      { id: "p2", name: "Product B", qty: 5, revenue: 100 },
    ],
  }),
  export: async (): Promise<Blob> =>
    new Blob(["id,name,qty\n1,A,10"], { type: "text/csv" }),
};
