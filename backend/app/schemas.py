"""
Pydantic schemas for request/response validation.
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


# ---------------------------------------------------------------------------
# Prediction Schemas
# ---------------------------------------------------------------------------

class TelemetryInput(BaseModel):
    """Sensor readings submitted to the /predict endpoint."""
    machine_id: str = Field(..., example="M-001", description="Unique machine identifier")
    air_temperature: float = Field(..., ge=290.0, le=310.0, description="Air temperature (K)")
    process_temperature: float = Field(..., ge=300.0, le=320.0, description="Process temperature (K)")
    rotational_speed: float = Field(..., ge=1000.0, le=2000.0, description="Rotational speed (RPM)")
    torque: float = Field(..., ge=10.0, le=80.0, description="Torque (Nm)")
    tool_wear: float = Field(..., ge=0.0, le=250.0, description="Tool wear duration (min)")

    class Config:
        json_schema_extra = {
            "example": {
                "machine_id": "M-001",
                "air_temperature": 298.1,
                "process_temperature": 308.6,
                "rotational_speed": 1551,
                "torque": 42.8,
                "tool_wear": 0,
            }
        }


class PredictionResponse(BaseModel):
    """Full ML inference result returned to the client."""
    machine_id: str
    failure_probability: float
    failure_predicted: bool
    failure_type: str
    health_status: str
    recommendation: str
    timestamp: datetime


# ---------------------------------------------------------------------------
# Machine Schemas
# ---------------------------------------------------------------------------

class MachineBase(BaseModel):
    machine_id: str
    name: str
    machine_type: str
    location: Optional[str] = "Factory Floor A"


class MachineCreate(MachineBase):
    pass


class MachineOut(MachineBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


# ---------------------------------------------------------------------------
# History / Analytics Schemas
# ---------------------------------------------------------------------------

class PredictionLogOut(BaseModel):
    id: int
    machine_id: str
    air_temperature: float
    process_temperature: float
    rotational_speed: float
    torque: float
    tool_wear: float
    failure_probability: float
    failure_predicted: bool
    failure_type: str
    health_status: str
    recommendation: str
    timestamp: datetime

    class Config:
        from_attributes = True
