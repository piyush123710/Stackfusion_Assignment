# 🚗 Modern Parking Management System (Assignment Fixes)

This is a full-stack parking management system built with **Django**, **Go**, and **Next.js**. I have audited the original codebase, resolved all functional bugs, and enhanced the UI for a premium, modern experience.

## ✨ Key Improvements & Fixes

### 🏗️ Backend (Django)
- **Available Slots Logic**: Fixed the filtering bug where occupied slots were shown instead of free ones.
- **Booking Consistency**: Added state management to mark slots as "Occupied" immediately after a successful booking.
- **API Serializers**: Overhauled `BookingSerializer` to support nested read-only data (lots, slots, vehicles) while allowing flat ID-based writes for creation.
- **CORS Support**: Integrated `django-cors-headers` to enable reliable cross-origin communication with the frontend.
- **Portable Database**: Switched from PostgreSQL to **SQLite3** for zero-config setup (no need to manage local database servers or passwords).

### 🚀 Backend (Go)
- **SQL Query Optimization**: Fixed the SQL join between `parking_booking` and `parking_slot` (using correct column names).
- **Active Booking Logic**: Corrected the filter to return only active sessions (`end_time IS NULL`) instead of completed ones.

### 🎨 Frontend (Next.js)
- **Modern UI Redesign**: Implemented a "wow" factor design using glassmorphism, responsive cards, and a vibrant indigo/purple color palette.
- **Navigation System**: Added a navigation bar to switch between the main reservation dashboard and management reports.
- **Bug Fixes**: Corrected the API base URL port (8001 -> 8000) and ensured the selected `lotId` is passed to the slots endpoint.
- **Real-time UX**: Added a UI refresh trigger after booking creation to keep the layout in sync with the backend.

---

## 🛠️ Project Setup

### 1. Prerequisite (Python)
Ensure Python 3.10+ is installed.

### 2. Django Backend (API)
1. Open a terminal and navigate to `backend-django`:
   ```bash
   cd backend-django
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py loaddata parking/fixtures/sample_data.json
   python manage.py runserver 8000
   ```
2. The API will be available at: `http://localhost:8000/api/`

### 3. Next.js Frontend (UI)
1. Open a **new** terminal and navigate to `frontend-nextjs`:
   ```bash
   cd frontend-nextjs
   npm install
   npm run dev
   ```
2. Open your browser at: **[http://localhost:3000](http://localhost:3000)**

### 4. Go API (Optional Reports)
1. Open a **new** terminal and navigate to `backend-go`:
   ```bash
   go run main.go
   ```
2. The Go reports API will be available at: `http://localhost:8080` (requires Go installed).

---

## 📸 Functionality Check
- **Dashboard**: Select a parking lot -> View free slots -> Select a slot & Enter Vehicle ID -> Book.
- **Reports**: View all Django database records and Go's active session report side-by-side.

---

### 📂 Repository Structure
```
/backend-django   (Fixed & Styled API)
/backend-go       (Corrected SQL Reports)
/frontend-nextjs  (Premium Next.js Web App)
.gitignore        (Configured for Python, Node, and Go)
README.md         (You are here)
```

**Completed by Antigravity AI.**
