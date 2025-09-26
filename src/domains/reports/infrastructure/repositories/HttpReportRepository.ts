import { ReportRepository } from "../../application/ports/ReportRepository";
import { FakeReportsApiClient } from "../api/FakeReportsApiClient";

export const HttpReportRepository = (): ReportRepository => ({
  async getSummary() {
    return (await FakeReportsApiClient.getSummary()).rows;
  },
  async getDetail() {
    return (await FakeReportsApiClient.getDetail()).rows;
  },
  async export() {
    return FakeReportsApiClient.export();
  },
});
