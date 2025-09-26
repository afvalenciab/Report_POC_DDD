import { Report } from "../../domain/entities/Report";

export class ReportCacheStorage {
  private static instance: ReportCacheStorage;
  private cache: Map<string, Report>;

  private constructor() {
    this.cache = new Map();
  }

  static getInstance(): ReportCacheStorage {
    if (!ReportCacheStorage.instance) {
      ReportCacheStorage.instance = new ReportCacheStorage();
    }
    return ReportCacheStorage.instance;
  }

  set(report: Report): void {
    this.cache.set(report.id, report);
  }

  get(id: string): Report | undefined {
    return this.cache.get(id);
  }

  clear(): void {
    this.cache.clear();
  }
}
