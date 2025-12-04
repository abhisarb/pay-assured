from pydantic import BaseModel
from typing import Optional, List
from datetime import date
from decimal import Decimal
from enum import Enum

class CaseStatus(str, Enum):
    NEW = "New"
    IN_FOLLOW_UP = "In Follow-up"
    PARTIALLY_PAID = "Partially Paid"
    CLOSED = "Closed"

class ClientBase(BaseModel):
    client_name: str
    company_name: str
    city: str
    contact_person: str
    phone: str
    email: str

class ClientCreate(ClientBase):
    pass

class Client(ClientBase):
    id: int

    class Config:
        orm_mode = True

class CaseBase(BaseModel):
    invoice_number: str
    invoice_amount: Decimal
    invoice_date: date
    due_date: date
    status: CaseStatus = CaseStatus.NEW
    last_follow_up_notes: Optional[str] = None

class CaseCreate(CaseBase):
    client_id: int

class CaseUpdate(BaseModel):
    status: Optional[CaseStatus] = None
    last_follow_up_notes: Optional[str] = None

class Case(CaseBase):
    id: int
    client_id: int
    client: Optional[Client] = None

    class Config:
        orm_mode = True
