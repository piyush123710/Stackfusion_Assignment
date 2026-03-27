import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchActiveBookingsReport, fetchBookings } from "../lib/api";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [activeReport, setActiveReport] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([fetchBookings(), fetchActiveBookingsReport()])
      .then(([bookingRows, reportRows]) => {
        setBookings(bookingRows);
        setActiveReport(reportRows);
      })
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="container">
      <nav className="nav">
        <Link href="/">Dashboard</Link>
        <Link href="/bookings">Bookings & Reports</Link>
      </nav>

      <h1>Management Reports</h1>
      
      {error ? <div className="error-msg">{error}</div> : null}

      <div className="card">
        <h3>Current Bookings (Django API)</h3>
        <p style={{ color: "var(--text-sub)", fontSize: "0.875rem", marginBottom: 16 }}>
          Latest records from the primary Django database.
        </p>
        <pre>{JSON.stringify(bookings, null, 2)}</pre>
      </div>

      <div className="card">
        <h3>Active Session Report (Go API)</h3>
        <p style={{ color: "var(--text-sub)", fontSize: "0.875rem", marginBottom: 16 }}>
          Real-time active booking session analysis from the Go service.
        </p>
        <pre>{JSON.stringify(activeReport, null, 2)}</pre>
      </div>
    </div>
  );
}
