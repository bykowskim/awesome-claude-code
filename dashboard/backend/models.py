"""Pydantic models for the surgeon productivity dashboard API."""

from __future__ import annotations

from pydantic import BaseModel, Field


class SurgeonInfo(BaseModel):
    id: str
    name: str


class KPIs(BaseModel):
    total_cases: int = Field(alias="totalCases", default=0)
    clinic_visits: int = Field(alias="clinicVisits", default=0)
    or_hours: float = Field(alias="orHours", default=0.0)
    rvus: float = 0.0
    cancellations: int = 0
    no_shows: int = Field(alias="noShows", default=0)

    model_config = {"populate_by_name": True}


class DateRange(BaseModel):
    start: str
    end: str


class DailyTrendPoint(BaseModel):
    date: str
    cases: int = 0
    clinic_visits: int = Field(alias="clinicVisits", default=0)
    or_hours: float = Field(alias="orHours", default=0.0)

    model_config = {"populate_by_name": True}


class WeeklyTrendPoint(BaseModel):
    week: str
    cases: int = 0
    clinic_visits: int = Field(alias="clinicVisits", default=0)
    or_hours: float = Field(alias="orHours", default=0.0)

    model_config = {"populate_by_name": True}


class LocationBreakdown(BaseModel):
    location: str
    cases: int = 0
    or_hours: float = Field(alias="orHours", default=0.0)

    model_config = {"populate_by_name": True}


class ServiceLineBreakdown(BaseModel):
    service_line: str = Field(alias="serviceLine")
    cases: int = 0
    or_hours: float = Field(alias="orHours", default=0.0)

    model_config = {"populate_by_name": True}


class SurgeonRow(BaseModel):
    surgeon_id: str = Field(alias="surgeonId")
    name: str
    cases: int = 0
    clinic_visits: int = Field(alias="clinicVisits", default=0)
    or_hours: float = Field(alias="orHours", default=0.0)
    rvus: float = 0.0
    cancellations: int = 0
    no_shows: int = Field(alias="noShows", default=0)

    model_config = {"populate_by_name": True}


class DashboardResponse(BaseModel):
    surgeon: SurgeonInfo
    date_range: DateRange = Field(alias="dateRange")
    kpis: KPIs
    daily_trend: list[DailyTrendPoint] = Field(alias="dailyTrend")
    weekly_trend: list[WeeklyTrendPoint] = Field(alias="weeklyTrend")
    location_breakdown: list[LocationBreakdown] = Field(alias="locationBreakdown")
    service_line_breakdown: list[ServiceLineBreakdown] = Field(alias="serviceLineBreakdown")
    surgeon_rows: list[SurgeonRow] = Field(alias="surgeonRows")
    surgeons: list[SurgeonInfo]

    model_config = {"populate_by_name": True}


class DashboardRequest(BaseModel):
    surgeon_id: str = Field(default="all", alias="surgeonId")
    start_date: str = Field(alias="startDate")
    end_date: str = Field(alias="endDate")
    location: str | None = None
    service_line: str | None = Field(default=None, alias="serviceLine")

    model_config = {"populate_by_name": True}
