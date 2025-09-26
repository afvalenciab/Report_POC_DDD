import { Report } from "../entities/Report";

export type ReportGeneratedEvent = {
  type: "REPORT_GENERATED";
  payload: {
    report: Report;
    timestamp: Date;
  };
};

export const createReportGeneratedEvent = (
  report: Report
): ReportGeneratedEvent => ({
  type: "REPORT_GENERATED",
  payload: {
    report,
    timestamp: new Date(),
  },
});
