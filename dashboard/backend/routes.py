"""Dashboard API routes."""

from __future__ import annotations

from fastapi import APIRouter, Depends, Query

from .auth import require_auth
from .models import DashboardRequest, DashboardResponse
from .services import get_dashboard

router = APIRouter(prefix="/api")


@router.get("/dashboard", response_model=DashboardResponse)
async def dashboard(
    surgeon_id: str = Query("all", alias="surgeonId"),
    start_date: str = Query(..., alias="startDate"),
    end_date: str = Query(..., alias="endDate"),
    location: str | None = Query(None),
    service_line: str | None = Query(None, alias="serviceLine"),
    _user: str = Depends(require_auth),
) -> DashboardResponse:
    """Return all surgeon productivity metrics for the selected filters."""
    req = DashboardRequest(
        surgeonId=surgeon_id,
        startDate=start_date,
        endDate=end_date,
        location=location,
        serviceLine=service_line,
    )
    return get_dashboard(req)
