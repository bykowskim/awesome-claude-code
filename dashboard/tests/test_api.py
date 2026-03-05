"""Tests for the dashboard API endpoint."""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from dashboard.backend.app import app


@pytest.fixture
def client():
    return TestClient(app)


AUTH_HEADER = {"Authorization": "Bearer dev-token"}


class TestDashboardEndpoint:
    """Tests for GET /api/dashboard."""

    def test_success(self, client: TestClient):
        resp = client.get(
            "/api/dashboard",
            params={"startDate": "2026-01-01", "endDate": "2026-01-31"},
            headers=AUTH_HEADER,
        )
        assert resp.status_code == 200
        data = resp.json()
        assert "kpis" in data
        assert "dailyTrend" in data
        assert "weeklyTrend" in data
        assert "surgeons" in data

    def test_with_surgeon_filter(self, client: TestClient):
        resp = client.get(
            "/api/dashboard",
            params={"surgeonId": "s1", "startDate": "2026-01-01", "endDate": "2026-01-31"},
            headers=AUTH_HEADER,
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["surgeon"]["id"] == "s1"
        assert data["surgeonRows"] == []

    def test_requires_date_params(self, client: TestClient):
        resp = client.get("/api/dashboard", headers=AUTH_HEADER)
        assert resp.status_code == 422  # missing required query params

    def test_unauthorized_without_token(self, client: TestClient):
        resp = client.get(
            "/api/dashboard",
            params={"startDate": "2026-01-01", "endDate": "2026-01-31"},
        )
        assert resp.status_code == 401

    def test_unauthorized_with_bad_token(self, client: TestClient):
        resp = client.get(
            "/api/dashboard",
            params={"startDate": "2026-01-01", "endDate": "2026-01-31"},
            headers={"Authorization": "Bearer wrong-token"},
        )
        assert resp.status_code == 401

    def test_response_shape(self, client: TestClient):
        resp = client.get(
            "/api/dashboard",
            params={"startDate": "2026-02-01", "endDate": "2026-02-07"},
            headers=AUTH_HEADER,
        )
        assert resp.status_code == 200
        data = resp.json()
        # Verify key structure
        assert "dateRange" in data
        assert data["dateRange"]["start"] == "2026-02-01"
        assert data["dateRange"]["end"] == "2026-02-07"
        assert isinstance(data["kpis"]["totalCases"], int)
        assert isinstance(data["kpis"]["orHours"], float)
        assert isinstance(data["locationBreakdown"], list)
        assert isinstance(data["serviceLineBreakdown"], list)
