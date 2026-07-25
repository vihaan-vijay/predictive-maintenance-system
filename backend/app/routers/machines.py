"""
/machines  — CRUD for the factory machine fleet registry.
"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import MachineCreate, MachineOut
from app.models.db_models import Machine

router = APIRouter(prefix="/machines", tags=["Machines"])


@router.get("/", response_model=List[MachineOut], summary="List all machines")
def list_machines(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(Machine).offset(skip).limit(limit).all()


@router.get("/{machine_id}", response_model=MachineOut, summary="Get machine by ID")
def get_machine(machine_id: str, db: Session = Depends(get_db)):
    machine = db.query(Machine).filter(Machine.machine_id == machine_id).first()
    if not machine:
        raise HTTPException(status_code=404, detail=f"Machine '{machine_id}' not found.")
    return machine


@router.post("/", response_model=MachineOut, status_code=201, summary="Register a new machine")
def create_machine(payload: MachineCreate, db: Session = Depends(get_db)):
    existing = db.query(Machine).filter(Machine.machine_id == payload.machine_id).first()
    if existing:
        raise HTTPException(status_code=409, detail=f"Machine '{payload.machine_id}' already registered.")
    machine = Machine(**payload.model_dump())
    db.add(machine)
    db.commit()
    db.refresh(machine)
    return machine


@router.delete("/{machine_id}", status_code=204, summary="Decommission a machine")
def delete_machine(machine_id: str, db: Session = Depends(get_db)):
    machine = db.query(Machine).filter(Machine.machine_id == machine_id).first()
    if not machine:
        raise HTTPException(status_code=404, detail=f"Machine '{machine_id}' not found.")
    machine.is_active = False
    db.commit()
