import { ReportRepository } from "../ports/ReportRepository";
import { GenerateReportRequest } from "../dtos/GenerateReportRequest";
import { getReportTypeConfig } from "../../domain/services/ReportTypeConfig";

export const getReportData =
  (deps: { repo: ReportRepository }) => async (req: GenerateReportRequest) => {
    const cfg = getReportTypeConfig(req.type);
    const summary = await deps.repo.getSummary({
      type: req.type,
      dateRange: req.dateRange,
      filters: req.extra,
    });
    const detail =
      cfg.defaultTabs.detail && req.includeDetail
        ? await deps.repo.getDetail({
            type: req.type,
            dateRange: req.dateRange,
            filters: req.extra,
          })
        : [];
    return { summary, detail };
  };
