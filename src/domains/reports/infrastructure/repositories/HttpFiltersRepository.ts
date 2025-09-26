import { FiltersRepository } from "../../application/ports/FiltersRepository";
import { FilterDef, ReportType } from "../../domain/value-objects";
import { FakeReportsApiClient } from "../api/FakeReportsApiClient";
import { getReportTypeConfig } from "../../domain/services/ReportTypeConfig";

export const HttpFiltersRepository = (): FiltersRepository => ({
  async getSchema(type: ReportType): Promise<FilterDef[]> {
    const { endpoints } = getReportTypeConfig(type);
    const res = await FakeReportsApiClient.getFilters(endpoints.filters);
    return res.filters as FilterDef[];
  },
});
