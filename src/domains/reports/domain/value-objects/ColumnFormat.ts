export type ColumnFormatType = "currency" | "percentage" | "number" | "text";

export interface ColumnFormatConfig {
  type: ColumnFormatType;
  options?: {
    decimals?: number;
    locale?: string;
    prefix?: string;
    suffix?: string;
  };
}

export type ColumnConfig = {
  key: string;
  format: ColumnFormatConfig;
};

export type TabColumnConfigs = {
  summary: ColumnConfig[];
  detail?: ColumnConfig[];
};
