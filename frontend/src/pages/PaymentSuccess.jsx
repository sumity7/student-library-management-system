import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import StudentLayout from "../components/StudentLayout";
import api from "../api/client";

export default function PaymentSuccess() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    api.get("/bookings/my").then((res) => {
      const b = res.data.bookings.find((bk) => bk._id === bookingId);
      setBooking(b);
    });
  }, [bookingId]);

  return (
    <StudentLayout title="Payment Success">
      <div style={{ maxWidth: 420, margin: "30px auto" }}>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 6 }}>✅</div>
          <div className="card-title" style={{ fontSize: 18, color: "var(--teal-400)" }}>Payment Successful!</div>
          <div className="muted" style={{ marginBottom: 18, fontSize: 13 }}>Your seat has been successfully booked.</div>

          <div style={{ textAlign: "left", marginBottom: 20 }}>
            {[
              ["Booking ID", booking?.bookingCode],
              ["Seat Number", booking?.seatNumber],
              ["Date", booking?.date],
              ["Time Slot", booking?.timeSlot],
              ["Amount", booking ? `₹${booking.amount}` : ""],
              ["Payment ID", booking?.razorpayPaymentId],
            ].map(([label, value]) => (
              <div key={label} className="field-row" style={{ marginBottom: 6 }}>
                <span className="muted" style={{ fontSize: 12.5 }}>{label}</span>
                <span style={{ textAlign: "right", color: "var(--text-light)", fontWeight: 600, fontSize: 12.5, wordBreak: "break-all" }}>{value || "—"}</span>
              </div>
            ))}
          </div>

          <button className="btn btn-outline btn-block" style={{ marginBottom: 10 }} onClick={() => window.print()}>
            ⬇ Download Receipt
          </button>
          <Link to="/dashboard" className="btn btn-primary btn-block">Go to Dashboard</Link>
        </div>
      </div>
    </StudentLayout>
  );
}
