import {
  DateRange,
  ExtraFilters,
  ReportType,
} from "../../domain/value-objects";

export type SummaryRow = Record<string, any>;
export type DetailRow = Record<string, any>;

export interface ReportRepository {
  getSummary(params: {
    type: ReportType;
    dateRange: DateRange;
    filters: ExtraFilters;
  }): Promise<SummaryRow[]>;
  getDetail(params: {
    type: ReportType;
    dateRange: DateRange;
    filters: ExtraFilters;
  }): Promise<DetailRow[]>;
  export(params: {
    type: ReportType;
    dateRange: DateRange;
    filters: ExtraFilters;
    format: "CSV" | "XLSX" | "PDF";
  }): Promise<Blob>;
}
