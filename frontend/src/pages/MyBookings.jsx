import React, { useEffect, useState } from "react";
import StudentLayout from "../components/StudentLayout";
import api from "../api/client";
import { useNavigate } from "react-router-dom";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    setLoading(true);
    const res = await api.get("/bookings/my");
    setBookings(res.data.bookings);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    if (!confirm("Cancel this booking?")) return;
    await api.delete(`/bookings/${id}`);
    load();
  };

  return (
    <StudentLayout title="My Bookings">
      <div className="card">
        {loading ? (
          <p className="muted">Loading...</p>
        ) : bookings.length === 0 ? (
          <div className="empty-state">No bookings yet.</div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Seat</th>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id}>
                    <td>{b.bookingCode}</td>
                    <td>{b.seatNumber}</td>
                    <td>{b.date}</td>
                    <td>{b.timeSlot}</td>
                    <td>₹{b.amount}</td>
                    <td>
                      <span className={`badge ${b.paymentStatus === "Paid" ? "badge-success" : "badge-warning"}`}>
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${b.bookingStatus === "Active" ? "badge-info" : b.bookingStatus === "Cancelled" ? "badge-danger" : "badge-success"}`}>
                        {b.bookingStatus}
                      </span>
                    </td>
                    <td>
                      {b.paymentStatus === "Pending" && b.bookingStatus === "Active" ? (
                        <button className="btn btn-primary btn-sm" onClick={() => navigate(`/payment/${b._id}`)}>Pay</button>
                      ) : (
                        <button className="btn btn-outline btn-sm" disabled>View</button>
                      )}
                      {b.bookingStatus === "Active" && (
                        <button className="btn btn-danger btn-sm" style={{ marginLeft: 6 }} onClick={() => cancel(b._id)}>Cancel</button>
                      )}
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
