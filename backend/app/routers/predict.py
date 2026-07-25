"""
/predict  — Run ML inference on submitted sensor telemetry.
"""
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import TelemetryInput, PredictionResponse
from app.models.db_models import PredictionLog
from app import ml_service

router = APIRouter(prefix="/predict", tags=["Prediction"])


@router.post("/", response_model=PredictionResponse, summary="Run ML failure prediction")
def predict(payload: TelemetryInput, db: Session = Depends(get_db)):
    """
    Accept sensor telemetry for a machine, run the RandomForest classifier,
    persist the result to the database, and return the full prediction response.
    """
    try:
        result = ml_service.run_prediction(
            air_temperature=payload.air_temperature,
            process_temperature=payload.process_temperature,
            rotational_speed=payload.rotational_speed,
            torque=payload.torque,
            tool_wear=payload.tool_wear,
        )
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc))

    now = datetime.utcnow()

    # Persist to DB
    log = PredictionLog(
        machine_id=payload.machine_id,
        air_temperature=payload.air_temperature,
        process_temperature=payload.process_temperature,
        rotational_speed=payload.rotational_speed,
        torque=payload.torque,
        tool_wear=payload.tool_wear,
        failure_probability=result["failure_probability"],
        failure_predicted=result["failure_predicted"],
        failure_type=result["failure_type"],
        health_status=result["health_status"],
        recommendation=result["recommendation"],
        timestamp=now,
    )
    db.add(log)
    db.commit()
    db.refresh(log)

    return PredictionResponse(
        machine_id=payload.machine_id,
        timestamp=now,
        **result,
    )
