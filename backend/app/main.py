"""
FastAPI application entry point for the PMMS backend.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine
from app.models.db_models import Base
from app.routers import predict, machines, history

# ---------------------------------------------------------------------------
# Create all database tables on startup
# ---------------------------------------------------------------------------
Base.metadata.create_all(bind=engine)

# ---------------------------------------------------------------------------
# App
# ---------------------------------------------------------------------------
app = FastAPI(
    title="Predictive Maintenance Management System — API",
    description=(
        "Backend service for the PMMS. Provides ML-powered failure prediction, "
        "machine fleet management, and historical analytics."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# ---------------------------------------------------------------------------
# CORS — allow Vite dev server
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Routers
# ---------------------------------------------------------------------------
app.include_router(predict.router)
app.include_router(machines.router)
app.include_router(history.router)


@app.get("/", tags=["Health"])
def root():
    return {"status": "ok", "service": "PMMS API v1.0.0"}


@app.get("/health", tags=["Health"])
def health():
    return {"status": "healthy"}
