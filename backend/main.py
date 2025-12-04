from fastapi import FastAPI, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from fastapi.middleware.cors import CORSMiddleware
import models, schemas, database

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="PayAssured API")

# CORS Setup
origins = [
    "http://localhost:5173", # Vite default port
    "http://localhost:5174", # Vite alternate port
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/clients", response_model=schemas.Client)
def create_client(client: schemas.ClientCreate, db: Session = Depends(get_db)):
    db_client = models.Client(**client.dict())
    db.add(db_client)
    db.commit()
    db.refresh(db_client)
    return db_client

@app.get("/clients", response_model=List[schemas.Client])
def read_clients(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    clients = db.query(models.Client).offset(skip).limit(limit).all()
    return clients

@app.post("/cases", response_model=schemas.Case)
def create_case(case: schemas.CaseCreate, db: Session = Depends(get_db)):
    # Validate client exists
    client = db.query(models.Client).filter(models.Client.id == case.client_id).first()
    if not client:
        raise HTTPException(status_code=404, detail="Client not found")
    
    db_case = models.Case(**case.dict())
    db.add(db_case)
    db.commit()
    db.refresh(db_case)
    return db_case

@app.get("/cases", response_model=List[schemas.Case])
def read_cases(
    skip: int = 0, 
    limit: int = 100, 
    status: Optional[str] = None,
    sort_by_due_date: Optional[str] = None, # 'asc' or 'desc'
    db: Session = Depends(get_db)
):
    query = db.query(models.Case)
    
    if status:
        query = query.filter(models.Case.status == status)
    
    if sort_by_due_date == 'asc':
        query = query.order_by(models.Case.due_date.asc())
    elif sort_by_due_date == 'desc':
        query = query.order_by(models.Case.due_date.desc())
        
    cases = query.offset(skip).limit(limit).all()
    return cases

@app.get("/cases/{case_id}", response_model=schemas.Case)
def read_case(case_id: int, db: Session = Depends(get_db)):
    case = db.query(models.Case).filter(models.Case.id == case_id).first()
    if case is None:
        raise HTTPException(status_code=404, detail="Case not found")
    return case

@app.patch("/cases/{case_id}", response_model=schemas.Case)
def update_case(case_id: int, case_update: schemas.CaseUpdate, db: Session = Depends(get_db)):
    db_case = db.query(models.Case).filter(models.Case.id == case_id).first()
    if db_case is None:
        raise HTTPException(status_code=404, detail="Case not found")
    
    update_data = case_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_case, key, value)
    
    db.add(db_case)
    db.commit()
    db.refresh(db_case)
    return db_case
