import React from "react";
import { useReportUI } from "../hooks/useReportUI";
import { useReportFilters } from "../hooks/useReportFilters";
import { useReportData } from "../hooks/useReportData";
import {
  createDateRange,
  createExtraFilters,
  ReportType,
} from "domains/reports/domain/value-objects";
import { GenerateReportRequest } from "domains/reports/application/dtos/GenerateReportRequest";

interface ReportViewProps {
  type: ReportType;
}

export const ReportView: React.FC<ReportViewProps> = ({ type }) => {
  const { tab, setTab } = useReportUI();
  const schema = useReportFilters(type);
  const dateRange = createDateRange(
    new Date(Date.now() - 7 * 86400000),
    new Date()
  );

  const req = schema
    ? {
        type,
        dateRange,
        extra: createExtraFilters(schema.schema, schema.values ?? {}),
        includeDetail: tab === "detail",
      }
    : ({} as GenerateReportRequest);

  const { data, isLoading } = useReportData(req);

  if (!schema) return <div>Loading filters...</div>;
  if (isLoading) return <div>Loading data...</div>;

  return (
    <div className="p-4">
      <h3 className="text-2xl font-bold mb-4">{type} Report</h3>
      <div className="flex gap-2 mb-4">
        <button
          type="button"
          className={`px-4 py-2 rounded ${
            tab === "summary" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setTab("summary")}
        >
          Summary
        </button>
        <button
          type="button"
          className={`px-4 py-2 rounded ${
            tab === "detail" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setTab("detail")}
        >
          Detail
        </button>
      </div>
      <div className="bg-white rounded shadow p-4">
        {tab === "summary" ? (
          <pre className="whitespace-pre-wrap">
            {JSON.stringify(data?.summary ?? [], null, 2)}
          </pre>
        ) : (
          <pre className="whitespace-pre-wrap">
            {JSON.stringify(data?.detail ?? [], null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
};
