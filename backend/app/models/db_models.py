"""
SQLAlchemy ORM models for the PMMS database.
"""
from datetime import datetime
from sqlalchemy import Column, Integer, Float, String, Boolean, DateTime
from app.database import Base


class Machine(Base):
    """Represents a physical machine in the factory fleet."""
    __tablename__ = "machines"

    id = Column(Integer, primary_key=True, index=True)
    machine_id = Column(String, unique=True, index=True, nullable=False)  # e.g. "M-001"
    name = Column(String, nullable=False)                                  # e.g. "CNC Mill Alpha"
    machine_type = Column(String, nullable=False)                          # L=Lathe, M=Milling, H=High-Speed
    location = Column(String, default="Factory Floor A")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class PredictionLog(Base):
    """Stores every ML inference result with its input telemetry snapshot."""
    __tablename__ = "prediction_logs"

    id = Column(Integer, primary_key=True, index=True)
    machine_id = Column(String, index=True, nullable=False)

    # --- Sensor Inputs ---
    air_temperature = Column(Float, nullable=False)       # Kelvin
    process_temperature = Column(Float, nullable=False)   # Kelvin
    rotational_speed = Column(Float, nullable=False)      # RPM
    torque = Column(Float, nullable=False)                # Nm
    tool_wear = Column(Float, nullable=False)             # Minutes

    # --- ML Outputs ---
    failure_probability = Column(Float, nullable=False)   # 0.0 – 1.0
    failure_predicted = Column(Boolean, nullable=False)
    failure_type = Column(String, default="No Failure")   # TWF / HDF / PWF / OSF / No Failure
    health_status = Column(String, nullable=False)        # Healthy / Maintenance Required / Critical
    recommendation = Column(String, default="No action required.")

    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
