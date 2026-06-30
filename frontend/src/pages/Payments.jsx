import React, { useEffect, useState } from "react";
import StudentLayout from "../components/StudentLayout";
import api from "../api/client";

export default function Payments() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get("/bookings/my").then((res) => setBookings(res.data.bookings));
  }, []);

  const totalPaid = bookings.filter((b) => b.paymentStatus === "Paid").reduce((s, b) => s + b.amount, 0);

  return (
    <StudentLayout title="Payments">
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">Total Paid</div>
          <div className="stat-value accent-teal">₹{totalPaid}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Transactions</div>
          <div className="stat-value accent-blue">{bookings.length}</div>
        </div>
      </div>
      <div className="card">
        <div className="card-title">Payment History</div>
        {bookings.length === 0 ? (
          <div className="empty-state">No payments yet.</div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Payment ID</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id}>
                    <td>{b.bookingCode}</td>
                    <td>{b.date}</td>
                    <td>₹{b.amount}</td>
                    <td style={{ fontSize: 11.5 }}>{b.razorpayPaymentId || "—"}</td>
                    <td>
                      <span className={`badge ${b.paymentStatus === "Paid" ? "badge-success" : "badge-warning"}`}>
                        {b.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
