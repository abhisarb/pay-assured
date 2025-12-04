from sqlalchemy import Column, Integer, String, Date, ForeignKey, Text, Numeric, Enum
from sqlalchemy.orm import relationship
import enum
from database import Base

class CaseStatus(str, enum.Enum):
    NEW = "New"
    IN_FOLLOW_UP = "In Follow-up"
    PARTIALLY_PAID = "Partially Paid"
    CLOSED = "Closed"

class Client(Base):
    __tablename__ = "clients"

    id = Column(Integer, primary_key=True, index=True)
    client_name = Column(String, nullable=False)
    company_name = Column(String, nullable=False)
    city = Column(String, nullable=False)
    contact_person = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    email = Column(String, nullable=False)

    cases = relationship("Case", back_populates="client")

class Case(Base):
    __tablename__ = "cases"

    id = Column(Integer, primary_key=True, index=True)
    client_id = Column(Integer, ForeignKey("clients.id"), nullable=False)
    invoice_number = Column(String, nullable=False)
    invoice_amount = Column(Numeric(10, 2), nullable=False)
    invoice_date = Column(Date, nullable=False)
    due_date = Column(Date, nullable=False)
    status = Column(String, default=CaseStatus.NEW) # Storing enum as string for simplicity in SQLite
    last_follow_up_notes = Column(Text, nullable=True)

    client = relationship("Client", back_populates="cases")
