"""Tests for the dashboard data service."""

from __future__ import annotations

from dashboard.backend.models import DashboardRequest
from dashboard.backend.services import SURGEONS, get_dashboard


class TestGetDashboard:
    """Tests for get_dashboard()."""

    def _make_request(self, **overrides) -> DashboardRequest:
        defaults = {
            "surgeonId": "all",
            "startDate": "2026-01-01",
            "endDate": "2026-01-31",
        }
        defaults.update(overrides)
        return DashboardRequest(**defaults)

    def test_returns_dashboard_response(self):
        resp = get_dashboard(self._make_request())
        assert resp.surgeon.id == "all"
        assert resp.date_range.start == "2026-01-01"
        assert resp.date_range.end == "2026-01-31"

    def test_kpis_are_positive(self):
        resp = get_dashboard(self._make_request())
        assert resp.kpis.total_cases > 0
        assert resp.kpis.clinic_visits > 0
        assert resp.kpis.or_hours > 0

    def test_daily_trend_covers_date_range(self):
        resp = get_dashboard(self._make_request())
        assert len(resp.daily_trend) == 31  # Jan has 31 days

    def test_weekly_trend_is_nonempty(self):
        resp = get_dashboard(self._make_request())
        assert len(resp.weekly_trend) > 0

    def test_location_breakdown_present(self):
        resp = get_dashboard(self._make_request())
        assert len(resp.location_breakdown) > 0
        for loc in resp.location_breakdown:
            assert loc.location
            assert loc.cases >= 0

    def test_service_line_breakdown_present(self):
        resp = get_dashboard(self._make_request())
        assert len(resp.service_line_breakdown) > 0

    def test_surgeon_rows_when_all(self):
        resp = get_dashboard(self._make_request(surgeonId="all"))
        assert len(resp.surgeon_rows) == len(SURGEONS) - 1  # excluding "all"

    def test_no_surgeon_rows_for_individual(self):
        resp = get_dashboard(self._make_request(surgeonId="s1"))
        assert len(resp.surgeon_rows) == 0

    def test_surgeons_list_included(self):
        resp = get_dashboard(self._make_request())
        ids = [s.id for s in resp.surgeons]
        assert "all" in ids
        assert "s1" in ids

    def test_deterministic_with_same_input(self):
        r1 = get_dashboard(self._make_request())
        r2 = get_dashboard(self._make_request())
        assert r1.kpis.total_cases == r2.kpis.total_cases

    def test_single_day_range(self):
        resp = get_dashboard(self._make_request(startDate="2026-02-15", endDate="2026-02-15"))
        assert len(resp.daily_trend) == 1
