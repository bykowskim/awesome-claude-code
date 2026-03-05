/** TypeScript types for the surgeon productivity dashboard API. */

export interface SurgeonInfo {
  id: string;
  name: string;
}

export interface KPIs {
  totalCases: number;
  clinicVisits: number;
  orHours: number;
  rvus: number;
  cancellations: number;
  noShows: number;
}

export interface DateRange {
  start: string;
  end: string;
}

export interface DailyTrendPoint {
  date: string;
  cases: number;
  clinicVisits: number;
  orHours: number;
}

export interface WeeklyTrendPoint {
  week: string;
  cases: number;
  clinicVisits: number;
  orHours: number;
}

export interface LocationBreakdown {
  location: string;
  cases: number;
  orHours: number;
}

export interface ServiceLineBreakdown {
  serviceLine: string;
  cases: number;
  orHours: number;
}

export interface SurgeonRow {
  surgeonId: string;
  name: string;
  cases: number;
  clinicVisits: number;
  orHours: number;
  rvus: number;
  cancellations: number;
  noShows: number;
}

export interface DashboardResponse {
  surgeon: SurgeonInfo;
  dateRange: DateRange;
  kpis: KPIs;
  dailyTrend: DailyTrendPoint[];
  weeklyTrend: WeeklyTrendPoint[];
  locationBreakdown: LocationBreakdown[];
  serviceLineBreakdown: ServiceLineBreakdown[];
  surgeonRows: SurgeonRow[];
  surgeons: SurgeonInfo[];
}

export interface DashboardFilters {
  surgeonId: string;
  startDate: string;
  endDate: string;
  location?: string;
  serviceLine?: string;
}
