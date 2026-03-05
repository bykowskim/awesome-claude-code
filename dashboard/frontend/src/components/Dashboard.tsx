import { useCallback, useEffect, useState } from "react";
import type { DashboardFilters, DashboardResponse } from "../types";
import { fetchDashboard } from "../api";
import { Filters } from "./Filters";
import { KPICards } from "./KPICards";
import { TrendChart } from "./TrendChart";
import { BreakdownChart } from "./BreakdownChart";
import { SurgeonTable } from "./SurgeonTable";

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function thirtyDaysAgo(): string {
  const d = new Date();
  d.setDate(d.getDate() - 30);
  return d.toISOString().slice(0, 10);
}

const defaultFilters: DashboardFilters = {
  surgeonId: "all",
  startDate: thirtyDaysAgo(),
  endDate: today(),
};

export function Dashboard() {
  const [filters, setFilters] = useState<DashboardFilters>(defaultFilters);
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (f: DashboardFilters) => {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetchDashboard(f);
      setData(resp);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(filters);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleApply = () => load(filters);

  // --- Loading state ---
  if (loading && !data) {
    return (
      <div style={{ textAlign: "center", padding: 48, color: "#6b7280" }}>
        <p style={{ fontSize: 18 }}>Loading dashboard...</p>
      </div>
    );
  }

  // --- Error state ---
  if (error && !data) {
    return (
      <div style={{ textAlign: "center", padding: 48, color: "#ef4444" }}>
        <p style={{ fontSize: 18 }}>Failed to load dashboard</p>
        <p style={{ fontSize: 14 }}>{error}</p>
        <button
          onClick={handleApply}
          style={{
            marginTop: 12,
            padding: "8px 20px",
            background: "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div>
      <Filters
        filters={filters}
        surgeons={data.surgeons}
        onChange={setFilters}
        onApply={handleApply}
      />

      {loading && (
        <div style={{ textAlign: "center", padding: 8, color: "#6b7280", fontSize: 13 }}>
          Updating...
        </div>
      )}

      <KPICards kpis={data.kpis} />

      <TrendChart data={data.weeklyTrend} />

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <BreakdownChart
          title="Cases by Location"
          items={data.locationBreakdown.map((l) => ({
            label: l.location,
            value: l.cases,
          }))}
          color="#3b82f6"
        />
        <BreakdownChart
          title="Cases by Service Line"
          items={data.serviceLineBreakdown.map((s) => ({
            label: s.serviceLine,
            value: s.cases,
          }))}
          color="#10b981"
        />
      </div>

      {data.surgeonRows.length > 0 && <SurgeonTable rows={data.surgeonRows} />}

      {/* Empty state when no data in range */}
      {data.dailyTrend.length === 0 && (
        <div style={{ textAlign: "center", padding: 32, color: "#9ca3af" }}>
          No data available for the selected date range.
        </div>
      )}
    </div>
  );
}
