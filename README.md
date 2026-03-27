# 🚗 Modern Parking Management System (StackFusion Assignment Fixes)

This repository contains a full-stack parking management system built with **Django**, **Go**, and **Next.js**. I have audited the codebase, resolved all functional bugs, and ensured all services work together seamlessly.

## 🛠️ Approach & Fixes Implemented

### 1. Go Backend (Reporting Service)
- **Database Migration**: The service was originally pointing to PostgreSQL, but the primary database is SQLite (shared with Django). I migrated the Go backend to use a pure Go SQLite driver (`modernc.org/sqlite`) to avoid CGO/binary compatibility issues and enable direct access to the `db.sqlite3` file.
- **Dependency Resolution**: Fixed the `missing go.sum entry` error by running `go mod tidy` and resolving the dependency graph.
- **SQL Syntax Compatibility**: Updated Postgres-specific `::text` casting and `FILTER(...)` clauses to SQLite-compatible syntax (`SUM(CASE WHEN ... THEN 1 ELSE 0 END)`).
- **CORS Support**: Added a Custom CORS middleware to allow requests from the Next.js frontend (especially important since the frontend might run on port 3001 if 3000 is occupied).
- **Port Conflict Resolution**: Fixed issues where the Go service was failing to start due to port 8080 being already in use by background processes.

### 2. Django Backend (Core API)
- **Booking Creation Fix (400 Bad Request)**: Resolved an issue where the `BookingSerializer` required a `start_time` from the frontend. Since `start_time` is set automatically by the backend, I marked `start_time` and `end_time` as `read_only_fields` in the serializer.
- **CORS Configuration**: Verified `django-cors-headers` configuration to ensure seamless communication with the frontend.
- **Dummy Data**: Loaded the `sample_data.json` fixture to provide a ready-to-use environment with 25 records (Parking Lots, Slots, and Vehicles).

### 3. Frontend (Next.js)
- **Service Connectivity**: Ensured the frontend correctly calls both the Django API (port 8000) and the Go reports API (port 8080).
- **Dynamic Port Handling**: Fixed issues arising from the frontend automatically switching to port 3001 when 3000 was busy.

---

## 📝 Assumptions Made
1. **Shared Database**: Assumed that the Go reporting service should read directly from the same SQLite database (`db.sqlite3`) used by the Django backend for real-time analysis.
2. **Environment Compliance**: Assumed a standard Windows/WSL environment where `gcc` might be incomplete, leading to the choice of a pure Go SQLite driver instead of CGO-based ones.
3. **Vehicle IDs**: Assumed that when booking, the user should provide a valid numerical ID for an existing `Vehicle` in the database (fixture ID 1 is provided for testing).

---

## 🚀 How to Run

### 1. Django Backend
```bash
cd backend-django
pip install -r requirements.txt
python manage.py migrate
python manage.py loaddata parking/fixtures/sample_data.json
python manage.py runserver 8000
```

### 2. Go Backend
```bash
cd backend-go
go mod tidy
go run main.go
```

### 3. Next.js Frontend
```bash
cd frontend-nextjs
npm install
npm run dev
```
Accessible at: **[http://localhost:3000](http://localhost:3000)** (or **3001** if 3000 is in use).

---

**Completed by Antigravity AI.**
