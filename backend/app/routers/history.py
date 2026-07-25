"""
/history  — Retrieve paginated prediction history and summary analytics.
"""
from typing import List, Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.database import get_db
from app.schemas import PredictionLogOut
from app.models.db_models import PredictionLog

router = APIRouter(prefix="/history", tags=["History & Analytics"])


@router.get("/", response_model=List[PredictionLogOut], summary="Paginated prediction history")
def get_history(
    machine_id: Optional[str] = Query(None, description="Filter by machine ID"),
    health_status: Optional[str] = Query(None, description="Filter by health status"),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=500),
    db: Session = Depends(get_db),
):
    query = db.query(PredictionLog).order_by(desc(PredictionLog.timestamp))
    if machine_id:
        query = query.filter(PredictionLog.machine_id == machine_id)
    if health_status:
        query = query.filter(PredictionLog.health_status == health_status)
    return query.offset(skip).limit(limit).all()


@router.get("/summary", summary="KPI summary for the Executive Dashboard")
def get_summary(db: Session = Depends(get_db)):
    """Returns counts per health status for the Executive Overview Dashboard."""
    from sqlalchemy import func
    rows = (
        db.query(PredictionLog.health_status, func.count(PredictionLog.id))
        .group_by(PredictionLog.health_status)
        .all()
    )
    totals = {row[0]: row[1] for row in rows}
    total = sum(totals.values())
    return {
        "total_predictions": total,
        "healthy": totals.get("Healthy", 0),
        "maintenance_required": totals.get("Maintenance Required", 0),
        "critical": totals.get("Critical", 0),
    }
