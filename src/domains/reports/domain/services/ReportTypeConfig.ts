import { ReportType } from "../value-objects/ReportType";
import { TabsConfig } from "../value-objects/TabConfig";

export type ReportTypeConfig = Readonly<{
  requiredFilters: string[]; // schema keys that are required
  tabs: TabsConfig;
  endpoints: {
    filters: string; // for fetching dynamic schema
    export: string;
  };
}>;

const CONFIG: Record<ReportType, ReportTypeConfig> = {
  SALES: {
    requiredFilters: ["dateRange"],
    tabs: {
      summary: {
        type: "summary",
        title: "Resumen de Ventas",
        order: 1,
        enabled: true,
        endpoint: "/reports/sales/summary",
        columnConfigs: [
          {
            key: "sales_context",
            format: { type: "text" },
          },
          {
            key: "sales_total",
            format: {
              type: "currency",
              options: {
                decimals: 2,
                locale: "es-MX",
                prefix: "$",
              },
            },
          },
        ],
      },
      detail: {
        type: "detail",
        title: "Detalle de Ventas",
        order: 2,
        enabled: true,
        endpoint: "/reports/sales/detail",
        columnConfigs: [
          {
            key: "product_name",
            format: { type: "text" },
          },
          {
            key: "quantity",
            format: {
              type: "number",
              options: { decimals: 0 },
            },
          },
          {
            key: "unit_price",
            format: {
              type: "currency",
              options: {
                decimals: 2,
                locale: "es-MX",
                prefix: "$",
              },
            },
          },
        ],
      },
      graphs: {
        type: "graphs",
        title: "Gráficos",
        order: 3,
        enabled: true,
        cards: [
          {
            id: "top-products",
            width: "half",
            visualization: {
              type: "table",
              title: "Top 10 Productos",
              endpoint: "/reports/sales/top-products",
              columnConfigs: [
                {
                  key: "product_name",
                  format: { type: "text" },
                },
                {
                  key: "total_sales",
                  format: {
                    type: "currency",
                    options: {
                      decimals: 2,
                      locale: "es-MX",
                      prefix: "$",
                    },
                  },
                },
              ],
            },
          },
          {
            id: "sales-by-category",
            width: "half",
            visualization: {
              type: "pie",
              title: "Ventas por Categoría",
              endpoint: "/reports/sales/by-category",
              options: {
                series: ["total_sales"],
                colors: ["#FF6B6B", "#4ECDC4", "#45B7D1"],
              },
            },
          },
          {
            id: "sales-trend",
            width: "full",
            visualization: {
              type: "bar",
              title: "Tendencia de Ventas",
              endpoint: "/reports/sales/trend",
              options: {
                xAxis: "date",
                yAxis: "total_sales",
                series: ["total_sales"],
              },
            },
          },
        ],
      },
    },
    endpoints: {
      filters: "/reports/sales/filters",
      export: "/reports/sales/export",
    },
  },
  ORDERS: {
    defaultTabs: TabsBoth,
    requiredFilters: ["dateRange"],
    endpoints: {
      filters: "/reports/orders/filters",
      summary: "/reports/orders/summary",
      detail: "/reports/orders/detail",
      export: "/reports/orders/export",
    },
  },
  PAYMENTS: {
    defaultTabs: TabsSummaryOnly,
    requiredFilters: ["dateRange"],
    endpoints: {
      filters: "/reports/payments/filters",
      summary: "/reports/payments/summary",
      detail: "/reports/payments/detail", // might not exist
      export: "/reports/payments/export",
    },
  },
};

export const getReportTypeConfig = (type: ReportType) => CONFIG[type];
