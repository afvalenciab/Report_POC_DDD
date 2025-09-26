export const REPORT_ENDPOINTS = {
  SALES: {
    filters: "/reports/sales/filters",
    summary: "/reports/sales/summary",
    detail: "/reports/sales/detail",
    export: "/reports/sales/export",
  },
  ORDERS: {
    filters: "/reports/orders/filters",
    summary: "/reports/orders/summary",
    detail: "/reports/orders/detail",
    export: "/reports/orders/export",
  },
  PAYMENTS: {
    filters: "/reports/payments/filters",
    summary: "/reports/payments/summary",
    detail: "/reports/payments/detail",
    export: "/reports/payments/export",
  },
} as const;
