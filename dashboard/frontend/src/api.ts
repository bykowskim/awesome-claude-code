import type { DashboardFilters, DashboardResponse } from "./types";

const API_TOKEN = "dev-token";

export async function fetchDashboard(
  filters: DashboardFilters
): Promise<DashboardResponse> {
  const params = new URLSearchParams({
    surgeonId: filters.surgeonId,
    startDate: filters.startDate,
    endDate: filters.endDate,
  });
  if (filters.location) params.set("location", filters.location);
  if (filters.serviceLine) params.set("serviceLine", filters.serviceLine);

  const res = await fetch(`/api/dashboard?${params.toString()}`, {
    headers: { Authorization: `Bearer ${API_TOKEN}` },
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
