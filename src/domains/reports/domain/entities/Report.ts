import { ReportType } from "../value-objects/ReportType";
import { DateRange } from "../value-objects/DateRange";
import { ExtraFilters } from "../value-objects/ExtraFilters";
import { Tabs } from "../value-objects/Tabs";

export type ReportProps = Readonly<{
  id: string;
  title: string;
  description?: string;
  note?: string;
  type: ReportType; // VO
  dateRange: DateRange; // VO
  extraFilters: ExtraFilters; // VO with dynamic schema
  tabs: Tabs; // VO (summary/detail)
  // Data does NOT go here; the entity represents the report definition
}>;

export type Report = ReportProps;

export const createReport = (p: ReportProps): Report => p;
