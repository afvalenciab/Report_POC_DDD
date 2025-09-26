export type ReportType = "SALES" | "ORDERS" | "PAYMENTS";

export const ensureReportType = (t: string): ReportType => {
  if (!["SALES", "ORDERS", "PAYMENTS"].includes(t))
    throw new Error("Invalid ReportType");
  return t as ReportType;
};
