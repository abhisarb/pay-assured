# PayAssured - Invoice Recovery Case Tracker

This is a full-stack application for managing clients and tracking invoice recovery cases.

## Tech Stack

- **Frontend**: React (Vite), TailwindCSS, Axios, React Router
- **Backend**: FastAPI (Python), SQLAlchemy, Pydantic
- **Database**: SQLite (Compatible with PostgreSQL)

## Project Structure

- `/frontend`: React application
- `/backend`: FastAPI application
- `/db`: Database schema (SQL script and SQLAlchemy models)
- `/screenshots`: Application screenshots

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- Docker (optional, for PostgreSQL)

### 1. Environment Configuration

1. Copy `.env.example` to `.env` (optional, defaults provided in code):
   ```bash
   cp .env.example .env
   ```

### 2. Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```
3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
   The API will be available at `http://localhost:8000`.
   API Documentation (Swagger UI): `http://localhost:8000/docs`

### 2. Frontend Setup

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Database Schema

**Clients Table**
- `id`: Integer (PK)
- `client_name`: String
- `company_name`: String
- `city`: String
- `contact_person`: String
- `phone`: String
- `email`: String

**Cases Table**
- `id`: Integer (PK)
- `client_id`: Integer (FK -> clients.id)
- `invoice_number`: String
- `invoice_amount`: Decimal
- `invoice_date`: Date
- `due_date`: Date
- `status`: String (New, In Follow-up, Partially Paid, Closed)
- `last_follow_up_notes`: Text

## Features
- **Client Management**: Create and list clients.
- **Case Management**: Create cases linked to clients.
- **Dashboard**: View all cases with status filtering and due date sorting.
- **Case Details**: Update case status and add follow-up notes.
