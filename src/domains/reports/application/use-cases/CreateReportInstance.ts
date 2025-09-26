import { createReport } from "../../domain/entities/Report";
import { getReportTypeConfig } from "../../domain/services/ReportTypeConfig";
import {
  ReportType,
  DateRange,
  ExtraFilters,
} from "../../domain/value-objects";

export const createReportInstance = (input: {
  id: string;
  title: string;
  description?: string;
  note?: string;
  type: ReportType;
  dateRange: DateRange;
  extra: ExtraFilters;
}) => {
  const cfg = getReportTypeConfig(input.type);
  return createReport({
    id: input.id,
    title: input.title,
    description: input.description,
    note: input.note,
    type: input.type,
    dateRange: input.dateRange,
    extraFilters: input.extra,
    tabs: cfg.defaultTabs,
  });
};
