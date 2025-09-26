import { ReportRepository } from "../ports/ReportRepository";
import { GenerateReportRequest } from "../dtos/GenerateReportRequest";

export const exportReport =
  (deps: { repo: ReportRepository }) =>
  async (req: GenerateReportRequest & { format: "CSV" | "XLSX" | "PDF" }) =>
    deps.repo.export({
      type: req.type,
      dateRange: req.dateRange,
      filters: req.extra,
      format: req.format,
    });
