"""
train_model.py
==============
Trains a RandomForestClassifier on the AI4I 2020 Predictive Maintenance
Benchmark Dataset (or synthetic data if the CSV is not yet downloaded),
saves the model and scaler to `ml/`, and seeds the SQLite database with
a sample machine fleet and 30 simulated prediction records.

Usage (from backend/ directory, with venv activated):
    python train_model.py
"""

import os
import sys
import logging
import json
from datetime import datetime, timedelta
import random

import numpy as np
import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, roc_auc_score

logging.basicConfig(level=logging.INFO, format="%(asctime)s | %(levelname)s | %(message)s")
log = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
ML_DIR = os.path.join(BASE_DIR, "ml")
MODEL_PATH = os.path.join(ML_DIR, "rf_model.joblib")
SCALER_PATH = os.path.join(ML_DIR, "scaler.joblib")
METRICS_PATH = os.path.join(ML_DIR, "metrics.json")
CSV_PATH = os.path.join(DATA_DIR, "ai4i2020.csv")

FEATURE_COLS = [
    "Air temperature [K]",
    "Process temperature [K]",
    "Rotational speed [rpm]",
    "Torque [Nm]",
    "Tool wear [min]",
]
TARGET_COL = "Machine failure"

os.makedirs(ML_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)


# ---------------------------------------------------------------------------
# 1. Data Loading / Synthetic Generation
# ---------------------------------------------------------------------------

def load_or_generate_dataset() -> pd.DataFrame:
    """
    Load the AI4I 2020 dataset CSV if present, otherwise generate a realistic
    synthetic dataset that mirrors the original's statistical properties.
    """
    if os.path.exists(CSV_PATH):
        log.info(f"Loading AI4I 2020 dataset from {CSV_PATH}")
        df = pd.read_csv(CSV_PATH)
        # Standardise column names (some Kaggle versions differ slightly)
        df.columns = [c.strip() for c in df.columns]
        return df

    log.warning("AI4I 2020 CSV not found — generating synthetic dataset (10 000 samples).")
    log.warning(
        "For best results, download the dataset from: "
        "https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset"
        " and save it to backend/data/ai4i2020.csv"
    )

    rng = np.random.default_rng(42)
    n = 10_000

    # Normal operating ranges based on the published dataset description
    air_temp = rng.normal(300.0, 2.0, n).clip(295, 304)
    proc_temp = air_temp + rng.normal(10.0, 1.0, n).clip(8, 12)
    rpm = rng.normal(1500, 150, n).clip(1168, 2886).astype(int)
    torque = rng.normal(40, 10, n).clip(3.8, 76.6)
    tool_wear = rng.integers(0, 254, n)

    # Failure rules (AI4I 2020 paper logic — approx 3.4 % failure rate)
    twf = tool_wear > 200
    hdf = (proc_temp - air_temp < 8.6) & (rpm < 1380)
    power = rpm * torque * (2 * np.pi / 60)
    pwf = (power < 3500) | (power > 9000)
    osf = (tool_wear * torque > 11_000)
    failure = (twf | hdf | pwf | osf).astype(int)

    df = pd.DataFrame(
        {
            "Air temperature [K]": air_temp,
            "Process temperature [K]": proc_temp,
            "Rotational speed [rpm]": rpm,
            "Torque [Nm]": torque,
            "Tool wear [min]": tool_wear,
            "Machine failure": failure,
        }
    )

    df.to_csv(CSV_PATH, index=False)
    log.info(f"Synthetic dataset saved to {CSV_PATH}")
    log.info(f"Failure rate: {failure.mean() * 100:.2f} %")
    return df


# ---------------------------------------------------------------------------
# 2. Train
# ---------------------------------------------------------------------------

def train(df: pd.DataFrame):
    X = df[FEATURE_COLS].values
    y = df[TARGET_COL].values

    log.info(f"Dataset shape: {X.shape}  |  Failure rate: {y.mean() * 100:.2f} %")

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    scaler = StandardScaler()
    X_train_sc = scaler.fit_transform(X_train)
    X_test_sc = scaler.transform(X_test)

    log.info("Training RandomForestClassifier …")
    model = RandomForestClassifier(
        n_estimators=200,
        max_depth=12,
        min_samples_leaf=5,
        class_weight="balanced",   # handles class imbalance
        random_state=42,
        n_jobs=-1,
    )
    model.fit(X_train_sc, y_train)

    # Evaluate
    y_pred = model.predict(X_test_sc)
    y_proba = model.predict_proba(X_test_sc)[:, 1]
    roc_auc = roc_auc_score(y_test, y_proba)

    report = classification_report(y_test, y_pred, output_dict=True)
    log.info(f"\n{classification_report(y_test, y_pred)}")
    log.info(f"ROC-AUC: {roc_auc:.4f}")

    # Save
    joblib.dump(model, MODEL_PATH)
    joblib.dump(scaler, SCALER_PATH)

    metrics = {
        "roc_auc": round(roc_auc, 4),
        "precision_class1": round(report["1"]["precision"], 4),
        "recall_class1": round(report["1"]["recall"], 4),
        "f1_class1": round(report["1"]["f1-score"], 4),
        "trained_at": datetime.utcnow().isoformat(),
        "n_samples": int(X.shape[0]),
        "n_estimators": 200,
    }
    with open(METRICS_PATH, "w") as f:
        json.dump(metrics, f, indent=2)

    log.info(f"Model saved  → {MODEL_PATH}")
    log.info(f"Scaler saved → {SCALER_PATH}")
    log.info(f"Metrics saved → {METRICS_PATH}")

    return model, scaler


# ---------------------------------------------------------------------------
# 3. Seed database with sample fleet + prediction history
# ---------------------------------------------------------------------------

def seed_database():
    """
    Inserts a sample factory fleet and 30 simulated prediction records
    into the SQLite database so the frontend has data to display immediately.
    """
    try:
        # Import here so Python path is correct
        sys.path.insert(0, BASE_DIR)
        from app.database import SessionLocal, engine
        from app.models.db_models import Base, Machine, PredictionLog

        Base.metadata.create_all(bind=engine)
        db = SessionLocal()

        # --- Machine fleet ---
        sample_machines = [
            {"machine_id": "M-001", "name": "CNC Mill Alpha",       "machine_type": "H", "location": "Floor A — Bay 1"},
            {"machine_id": "M-002", "name": "Lathe Press Beta",     "machine_type": "L", "location": "Floor A — Bay 2"},
            {"machine_id": "M-003", "name": "Milling Station Gamma","machine_type": "M", "location": "Floor B — Bay 1"},
            {"machine_id": "M-004", "name": "CNC Router Delta",     "machine_type": "H", "location": "Floor B — Bay 3"},
            {"machine_id": "M-005", "name": "Lathe Unit Epsilon",   "machine_type": "L", "location": "Floor C — Bay 1"},
        ]
        for m in sample_machines:
            if not db.query(Machine).filter(Machine.machine_id == m["machine_id"]).first():
                db.add(Machine(**m))
        db.commit()
        log.info(f"Seeded {len(sample_machines)} machines.")

        # --- Prediction history ---
        loaded_model = joblib.load(MODEL_PATH)
        loaded_scaler = joblib.load(SCALER_PATH)
        rng = random.Random(99)
        now = datetime.utcnow()

        for i in range(30):
            mid = f"M-{rng.randint(1, 5):03d}"
            air_t = rng.uniform(295, 303)
            proc_t = air_t + rng.uniform(8, 12)
            rpm = rng.uniform(1200, 1800)
            tq = rng.uniform(20, 65)
            tw = rng.uniform(0, 220)

            feat = np.array([[air_t, proc_t, rpm, tq, tw]])
            feat_sc = loaded_scaler.transform(feat)
            prob = float(loaded_model.predict_proba(feat_sc)[0][1])
            predicted = prob >= 0.35

            if prob >= 0.70:
                health = "Critical"
                rec = "⚠️ IMMEDIATE ACTION: Shut down for emergency inspection."
            elif prob >= 0.35:
                health = "Maintenance Required"
                rec = "🔧 Schedule maintenance within 12 operating hours."
            else:
                health = "Healthy"
                rec = "✅ No action required."

            ftype = "No Failure"
            if predicted:
                power = rpm * tq * (2 * np.pi / 60)
                if tw > 200:                           ftype = "TWF"
                elif (proc_t - air_t) < 8.6 and rpm < 1380: ftype = "HDF"
                elif power < 3500 or power > 9000:    ftype = "PWF"
                elif tw * tq > 11000:                  ftype = "OSF"

            ts = now - timedelta(hours=rng.uniform(0, 168))

            log_entry = PredictionLog(
                machine_id=mid,
                air_temperature=round(air_t, 2),
                process_temperature=round(proc_t, 2),
                rotational_speed=round(rpm, 1),
                torque=round(tq, 2),
                tool_wear=round(tw, 1),
                failure_probability=round(prob, 4),
                failure_predicted=predicted,
                failure_type=ftype,
                health_status=health,
                recommendation=rec,
                timestamp=ts,
            )
            db.add(log_entry)

        db.commit()
        db.close()
        log.info("Seeded 30 simulated prediction records.")

    except Exception as exc:
        log.error(f"Database seeding failed: {exc}")
        raise


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    log.info("=" * 60)
    log.info("PMMS — Model Training & Database Seeding Script")
    log.info("=" * 60)

    df = load_or_generate_dataset()
    train(df)
    seed_database()

    log.info("=" * 60)
    log.info("✅ Training complete. You can now start the API server:")
    log.info("   uvicorn app.main:app --reload")
    log.info("=" * 60)
