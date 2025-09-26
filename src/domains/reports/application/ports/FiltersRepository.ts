import { FilterDef, ReportType } from "../../domain/value-objects";

export interface FiltersRepository {
  getSchema(type: ReportType): Promise<FilterDef[]>;
}
