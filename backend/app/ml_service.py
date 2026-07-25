"""
ML Inference Service — loads the trained model and scaler from disk,
then exposes a single `run_prediction()` function consumed by the API routers.
"""
import os
import joblib
import numpy as np

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # backend/
MODEL_PATH = os.path.join(BASE_DIR, "ml", "rf_model.joblib")
SCALER_PATH = os.path.join(BASE_DIR, "ml", "scaler.joblib")

# ---------------------------------------------------------------------------
# Load artefacts (fail loudly if not trained yet)
# ---------------------------------------------------------------------------
_model = None
_scaler = None


def _load_artefacts():
    global _model, _scaler
    if _model is None:
        if not os.path.exists(MODEL_PATH):
            raise FileNotFoundError(
                f"Trained model not found at {MODEL_PATH}. "
                "Run `python train_model.py` from the backend/ directory first."
            )
        _model = joblib.load(MODEL_PATH)
        _scaler = joblib.load(SCALER_PATH)


# ---------------------------------------------------------------------------
# Helper: map probability → health status + recommendation
# ---------------------------------------------------------------------------

FAILURE_THRESHOLDS = {
    "critical": 0.70,
    "maintenance": 0.35,
}

FAILURE_TYPE_RULES = {
    "TWF": "Tool Wear Failure: Cutting tool has exceeded safe wear limits.",
    "HDF": "Heat Dissipation Failure: Process-to-air temperature differential is too high.",
    "PWF": "Power Failure: Rotational speed × torque product exceeds motor rating.",
    "OSF": "Overstrain Failure: Tool wear × torque product is critically high.",
}

RECOMMENDATIONS = {
    "Critical": (
        "⚠️ IMMEDIATE ACTION: Shut down the machine and perform emergency inspection. "
        "Replace cutting tool insert, verify coolant flow, and check motor current draw."
    ),
    "Maintenance Required": (
        "🔧 Schedule preventive maintenance within the next 12 operating hours. "
        "Inspect tool wear, lubricate bearings, and verify temperature sensors."
    ),
    "Healthy": "✅ No action required. Continue normal operation and standard monitoring intervals.",
}


def _determine_failure_type(
    air_temp: float,
    process_temp: float,
    rpm: float,
    torque: float,
    tool_wear: float,
) -> str:
    """Rule-based failure type classification matching AI4I 2020 dataset logic."""
    # Tool Wear Failure
    if tool_wear > 200:
        return "TWF"
    # Heat Dissipation Failure
    if (process_temp - air_temp) < 8.6 and rpm < 1380:
        return "HDF"
    # Power Failure
    power = rpm * torque * (2 * np.pi / 60)
    if power < 3500 or power > 9000:
        return "PWF"
    # Overstrain Failure
    if tool_wear * torque > 11000:
        return "OSF"
    return "No Failure"


def run_prediction(
    air_temperature: float,
    process_temperature: float,
    rotational_speed: float,
    torque: float,
    tool_wear: float,
) -> dict:
    """
    Run a full ML inference pipeline.

    Returns a dict containing:
        failure_probability, failure_predicted, failure_type,
        health_status, recommendation
    """
    _load_artefacts()

    features = np.array([[air_temperature, process_temperature, rotational_speed, torque, tool_wear]])
    features_scaled = _scaler.transform(features)

    # Probability of class 1 (failure)
    prob = float(_model.predict_proba(features_scaled)[0][1])
    predicted = prob >= FAILURE_THRESHOLDS["maintenance"]

    # Health status
    if prob >= FAILURE_THRESHOLDS["critical"]:
        health_status = "Critical"
    elif prob >= FAILURE_THRESHOLDS["maintenance"]:
        health_status = "Maintenance Required"
    else:
        health_status = "Healthy"

    # Failure type (only meaningful when failure is predicted)
    failure_type = (
        _determine_failure_type(air_temperature, process_temperature, rotational_speed, torque, tool_wear)
        if predicted else "No Failure"
    )

    recommendation = RECOMMENDATIONS[health_status]

    return {
        "failure_probability": round(prob, 4),
        "failure_predicted": predicted,
        "failure_type": failure_type,
        "health_status": health_status,
        "recommendation": recommendation,
    }
