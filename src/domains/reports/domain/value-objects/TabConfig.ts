import { CardConfig } from "./VisualizationType";
import { ColumnConfig } from "./ColumnFormat";

export type TabType = "summary" | "detail" | "graphs" | "custom";

export interface BaseTabConfig {
  type: TabType;
  title: string;
  order: number;
  enabled: boolean;
}

export interface DataTableTabConfig extends BaseTabConfig {
  type: "summary" | "detail";
  endpoint: string;
  columnConfigs: ColumnConfig[];
}

export interface DashboardTabConfig extends BaseTabConfig {
  type: "graphs" | "custom";
  cards: CardConfig[];
}

export type TabConfig = DataTableTabConfig | DashboardTabConfig;

export type TabsConfig = {
  [key in TabType]?: TabConfig;
};
