import { useEffect, useState } from "react";
import { HttpFiltersRepository } from "../../infrastructure/repositories/HttpFiltersRepository";
import { getReportFilters } from "../../application/use-cases/GetReportFilters";
import { ReportType, ExtraFilters } from "../../domain/value-objects";

export const useReportFilters = (type: ReportType) => {
  const [filters, setFilters] = useState<ExtraFilters | null>(null);
  useEffect(() => {
    getReportFilters({ filtersRepo: HttpFiltersRepository() })(type).then(
      setFilters
    );
  }, [type]);
  return filters;
};
