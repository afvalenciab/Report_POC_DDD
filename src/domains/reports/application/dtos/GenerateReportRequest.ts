import {
  DateRange,
  ExtraFilters,
  ReportType,
} from "../../domain/value-objects";

export type GenerateReportRequest = Readonly<{
  type: ReportType;
  dateRange: DateRange;
  extra: ExtraFilters;
  includeDetail?: boolean; // based on tabs
}>;
