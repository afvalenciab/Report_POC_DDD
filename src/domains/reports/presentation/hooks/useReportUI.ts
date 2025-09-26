import { useState } from "react";

export const useReportUI = () => {
  const [tab, setTab] = useState<"summary" | "detail">("summary");
  return { tab, setTab };
};
