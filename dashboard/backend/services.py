"""Data service for surgeon productivity dashboard.

Provides mock data for development. In production, replace the ``_query_*``
helpers with real database queries (using indexed fields on surgeon_id,
date, location, and service_line to avoid N+1 issues).
"""

from __future__ import annotations

import random
from datetime import date, datetime, timedelta

from .models import (
    DailyTrendPoint,
    DashboardRequest,
    DashboardResponse,
    DateRange,
    KPIs,
    LocationBreakdown,
    ServiceLineBreakdown,
    SurgeonInfo,
    SurgeonRow,
    WeeklyTrendPoint,
)

# ---------------------------------------------------------------------------
# Mock reference data
# ---------------------------------------------------------------------------

SURGEONS: list[SurgeonInfo] = [
    SurgeonInfo(id="all", name="All Surgeons"),
    SurgeonInfo(id="s1", name="Dr. Smith"),
    SurgeonInfo(id="s2", name="Dr. Patel"),
    SurgeonInfo(id="s3", name="Dr. Johnson"),
    SurgeonInfo(id="s4", name="Dr. Garcia"),
]

LOCATIONS = ["Main Hospital", "Ambulatory Center", "Downtown Clinic"]
SERVICE_LINES = ["Orthopedics", "General Surgery", "Cardiac", "Neurosurgery"]


def _seed(req: DashboardRequest) -> None:
    """Seed the RNG for deterministic mock data per request."""
    random.seed(f"{req.surgeon_id}-{req.start_date}-{req.end_date}")


def _date_range(start: str, end: str) -> list[date]:
    s = datetime.strptime(start, "%Y-%m-%d").date()
    e = datetime.strptime(end, "%Y-%m-%d").date()
    days: list[date] = []
    cur = s
    while cur <= e:
        days.append(cur)
        cur += timedelta(days=1)
    return days


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------


def get_dashboard(req: DashboardRequest) -> DashboardResponse:
    """Return all dashboard metrics for the given filters in a single call."""
    _seed(req)

    days = _date_range(req.start_date, req.end_date)
    is_all = req.surgeon_id == "all"
    multiplier = 4 if is_all else 1

    # --- daily trend ---
    daily: list[DailyTrendPoint] = []
    for d in days:
        daily.append(
            DailyTrendPoint(
                date=d.isoformat(),
                cases=random.randint(1, 6) * multiplier,
                clinicVisits=random.randint(2, 10) * multiplier,
                orHours=round(random.uniform(2.0, 8.0) * multiplier, 1),
            )
        )

    # --- weekly trend ---
    weeks: dict[str, list[DailyTrendPoint]] = {}
    for dp in daily:
        dt = datetime.strptime(dp.date, "%Y-%m-%d").date()
        wk = dt.isocalendar()
        key = f"{wk.year}-W{wk.week:02d}"
        weeks.setdefault(key, []).append(dp)

    weekly: list[WeeklyTrendPoint] = []
    for wk_key in sorted(weeks):
        pts = weeks[wk_key]
        weekly.append(
            WeeklyTrendPoint(
                week=wk_key,
                cases=sum(p.cases for p in pts),
                clinicVisits=sum(p.clinic_visits for p in pts),
                orHours=round(sum(p.or_hours for p in pts), 1),
            )
        )

    # --- KPIs ---
    kpis = KPIs(
        totalCases=sum(d.cases for d in daily),
        clinicVisits=sum(d.clinic_visits for d in daily),
        orHours=round(sum(d.or_hours for d in daily), 1),
        rvus=round(random.uniform(800, 2500) * multiplier, 1),
        cancellations=random.randint(3, 20) * multiplier,
        noShows=random.randint(2, 15) * multiplier,
    )

    # --- breakdowns ---
    locs: list[LocationBreakdown] = []
    for loc in LOCATIONS:
        c = random.randint(10, 60) * multiplier
        locs.append(
            LocationBreakdown(
                location=loc,
                cases=c,
                orHours=round(c * random.uniform(1.5, 3.0), 1),
            )
        )

    slines: list[ServiceLineBreakdown] = []
    for sl in SERVICE_LINES:
        c = random.randint(8, 50) * multiplier
        slines.append(
            ServiceLineBreakdown(
                serviceLine=sl,
                cases=c,
                orHours=round(c * random.uniform(1.5, 3.0), 1),
            )
        )

    # --- per-surgeon rows (only meaningful when "all") ---
    rows: list[SurgeonRow] = []
    if is_all:
        for s in SURGEONS[1:]:  # skip "all"
            rows.append(
                SurgeonRow(
                    surgeonId=s.id,
                    name=s.name,
                    cases=random.randint(20, 60),
                    clinicVisits=random.randint(40, 120),
                    orHours=round(random.uniform(40, 120), 1),
                    rvus=round(random.uniform(400, 1200), 1),
                    cancellations=random.randint(1, 8),
                    noShows=random.randint(0, 6),
                )
            )

    selected = next((s for s in SURGEONS if s.id == req.surgeon_id), SURGEONS[0])

    return DashboardResponse(
        surgeon=selected,
        dateRange=DateRange(start=req.start_date, end=req.end_date),
        kpis=kpis,
        dailyTrend=daily,
        weeklyTrend=weekly,
        locationBreakdown=locs,
        serviceLineBreakdown=slines,
        surgeonRows=rows,
        surgeons=SURGEONS,
    )
