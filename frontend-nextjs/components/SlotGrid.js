import { createBooking } from "../lib/api";

export default function SlotGrid({ slots, selectedVehicle, fetchSlots }) {
  async function handleBook(slotId) {
    if (!selectedVehicle) {
      alert("Select a vehicle first");
      return;
    }

    try {
      await createBooking({
        vehicle: Number(selectedVehicle),
        slot: slotId
      });
      alert("Booking created");
      fetchSlots();
    } catch (err) {
      alert(err.message);
    }
  }

  if (!slots.length) {
    return <p style={{ textAlign: "center", color: "var(--text-sub)", padding: "20px" }}>No available slots found for this lot.</p>;
  }

  return (
    <div className="slot-grid">
      {slots.map((slot) => (
        <div 
          key={slot.id} 
          className={`slot-card ${slot.is_occupied ? 'occupied' : 'free'}`}
          onClick={() => !slot.is_occupied && handleBook(slot.id)}
          style={{ cursor: slot.is_occupied ? 'not-allowed' : 'pointer' }}
        >
          <div className="slot-number">#{slot.number}</div>
          <div className="slot-status">{slot.is_occupied ? "Occupied" : "Available"}</div>
          {!slot.is_occupied && (
            <div style={{ marginTop: '12px', fontSize: '0.75rem', fontWeight: '600', color: 'var(--primary)' }}>
              BOOK NOW →
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
