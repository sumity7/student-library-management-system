import React, { useEffect, useState } from "react";
import StudentLayout from "../components/StudentLayout";
import api from "../api/client";
import { useNavigate } from "react-router-dom";

export default function BookSeat() {
  const navigate = useNavigate();
  const todayISO = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(todayISO);
  const [timeSlots, setTimeSlots] = useState([]);
  const [timeSlot, setTimeSlot] = useState("");
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadSeats = async (d, slot) => {
    setLoading(true);
    try {
      const res = await api.get("/seats", { params: { date: d, timeSlot: slot } });
      setSeats(res.data.seats);
      if (!slot && res.data.timeSlots.length) {
        setTimeSlots(res.data.timeSlots);
        setTimeSlot(res.data.timeSlots[0]);
      }
    } catch (e) {
      setError("Failed to load seats");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSeats(date, "");
  }, []);

  useEffect(() => {
    if (timeSlot) loadSeats(date, timeSlot);
  }, [date, timeSlot]);

  const proceed = async () => {
    if (!selectedSeat) return;
    setError("");
    try {
      const res = await api.post("/bookings", {
        seatNumber: selectedSeat,
        date,
        timeSlot,
        amount: 50,
      });
      navigate(`/payment/${res.data.booking._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create booking");
    }
  };

  return (
    <StudentLayout title="Book Your Seat">
      {error && <div className="error-text">{error}</div>}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
        <div className="card">
          <div className="card-title">Select a Seat</div>
          {loading ? (
            <p className="muted">Loading seats...</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 8 }}>
              {seats.map((s) => {
                const isSelected = selectedSeat === s.seatNumber;
                const isBooked = s.status === "Booked" || s.status === "Blocked";
                return (
                  <button
                    key={s.seatNumber}
                    disabled={isBooked}
                    onClick={() => setSelectedSeat(s.seatNumber)}
                    style={{
                      aspectRatio: "1",
                      borderRadius: 8,
                      border: "1px solid var(--border-soft)",
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: isBooked ? "not-allowed" : "pointer",
                      background: isBooked
                        ? "var(--rose-400)"
                        : isSelected
                        ? "var(--blue-600)"
                        : "var(--navy-800)",
                      color: isBooked || isSelected ? "#fff" : "var(--text-light)",
                      opacity: isBooked ? 0.6 : 1,
                    }}
                  >
                    {s.seatNumber}
                  </button>
                );
              })}
            </div>
          )}
          <div style={{ display: "flex", gap: 16, marginTop: 16, fontSize: 12 }}>
            <span><span style={{ display: "inline-block", width: 10, height: 10, background: "var(--navy-800)", borderRadius: 3, marginRight: 6 }} />Available</span>
            <span><span style={{ display: "inline-block", width: 10, height: 10, background: "var(--rose-400)", borderRadius: 3, marginRight: 6 }} />Booked</span>
            <span><span style={{ display: "inline-block", width: 10, height: 10, background: "var(--blue-600)", borderRadius: 3, marginRight: 6 }} />Selected</span>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Book Your Seat</div>
          <div className="field">
            <label>Select Date</label>
            <input type="date" min={todayISO} value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="field">
            <label>Select Time Slot</label>
            <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
              {timeSlots.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Selected Seat</label>
            <input readOnly value={selectedSeat ? `Seat ${selectedSeat}` : "None selected"} />
          </div>
          <div className="flex-between" style={{ margin: "16px 0", color: "var(--text-light)" }}>
            <span className="muted">Seat Fee</span>
            <strong>₹50</strong>
          </div>
          <button className="btn btn-primary btn-block" disabled={!selectedSeat} onClick={proceed}>
            Proceed to Payment
          </button>
        </div>
      </div>
    </StudentLayout>
  );
}
