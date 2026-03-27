import Link from "next/link";
import { useEffect, useState } from "react";
import SlotGrid from "../components/SlotGrid";
import { fetchAvailableSlots, fetchLots } from "../lib/api";

export default function HomePage() {
  const [lots, setLots] = useState([]);
  const [slots, setSlots] = useState([]);
  const [selectedLot, setSelectedLot] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLots()
      .then(setLots)
      .catch((err) => setError(err.message));
  }, []);

  async function loadSlots() {
    if (!selectedLot) {
      setError("Please select a parking lot first.");
      return;
    }
    try {
      setError("");
      const parsed = await fetchAvailableSlots(selectedLot);
      setSlots(parsed);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <nav className="nav">
        <Link href="/">Dashboard</Link>
        <Link href="/bookings">Bookings & Reports</Link>
      </nav>

      <h1>Parking Management</h1>

      <div className="card">
        <h3>Reservation Details</h3>
        
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="lot">Parking Lot</label>
          <select id="lot" value={selectedLot} onChange={(e) => setSelectedLot(e.target.value)}>
            <option value="">Choose a location...</option>
            {lots.map((lot) => (
              <option key={lot.id} value={lot.id}>
                {lot.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label htmlFor="vehicle">Vehicle ID (Numerical)</label>
          <input
            id="vehicle"
            type="number"
            placeholder="e.g. 1"
            value={selectedVehicle}
            onChange={(e) => setSelectedVehicle(e.target.value)}
          />
        </div>

        <button className="btn-primary" onClick={loadSlots}>
          Check Available Slots
        </button>
      </div>

      {error ? <div className="error-msg">{error}</div> : null}

      <div className="card">
        <h3>Available Slots</h3>
        <p style={{ color: "var(--text-sub)", fontSize: "0.875rem", marginBottom: 20 }}>
          {slots.length ? "Select a slot below to complete your booking." : "Select a lot and click the button above to view slots."}
        </p>
        <SlotGrid slots={slots} selectedVehicle={selectedVehicle} fetchSlots={loadSlots} />
      </div>
    </div>
  );
}
