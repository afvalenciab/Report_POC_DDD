import { FiltersRepository } from "../ports/FiltersRepository";
import { ReportType, createExtraFilters } from "../../domain/value-objects";

export const getReportFilters =
  (deps: { filtersRepo: FiltersRepository }) => async (type: ReportType) => {
    const schema = await deps.filtersRepo.getSchema(type);
    // initialize empty values
    return createExtraFilters(schema, {});
  };
