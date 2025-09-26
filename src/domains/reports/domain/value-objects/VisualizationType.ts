export type ChartType = "pie" | "bar" | "line" | "table";

export interface BaseVisualizationConfig {
  type: ChartType;
  title: string;
  endpoint: string;
  columnConfigs?: ColumnConfig[];
}

export interface TableConfig extends BaseVisualizationConfig {
  type: "table";
  pagination?: {
    pageSize: number;
    enabled: boolean;
  };
}

export interface ChartConfig extends BaseVisualizationConfig {
  type: "pie" | "bar" | "line";
  options?: {
    xAxis?: string;
    yAxis?: string;
    series?: string[];
    colors?: string[];
  };
}

export type VisualizationConfig = TableConfig | ChartConfig;

export type CardConfig = {
  id: string;
  visualization: VisualizationConfig;
  width: "full" | "half" | "third";
  height?: number;
};
