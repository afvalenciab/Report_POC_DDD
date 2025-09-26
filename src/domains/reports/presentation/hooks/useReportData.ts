import { useQuery } from "@tanstack/react-query";
import { HttpReportRepository } from "../../infrastructure/repositories/HttpReportRepository";
import { getReportData } from "../../application/use-cases/GetReportData";
import { GenerateReportRequest } from "../../application/dtos/GenerateReportRequest";

export const useReportData = (req: GenerateReportRequest) => {
  return useQuery({
    queryKey: [
      "report",
      req.type,
      req.dateRange,
      req.extra.values,
      req.includeDetail,
    ],
    queryFn: async () => getReportData({ repo: HttpReportRepository() })(req),
    staleTime: 5 * 60_000,
  });
};
