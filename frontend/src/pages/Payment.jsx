import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StudentLayout from "../components/StudentLayout";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (document.getElementById("razorpay-sdk")) return resolve(true);
    const script = document.createElement("script");
    script.id = "razorpay-sdk";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

export default function Payment() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/bookings/my").then((res) => {
      const b = res.data.bookings.find((bk) => bk._id === bookingId);
      setBooking(b);
    });
  }, [bookingId]);

  const payNow = async () => {
    setError("");
    setProcessing(true);
    try {
      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded) {
        setError("Failed to load Razorpay SDK. Check your internet connection.");
        setProcessing(false);
        return;
      }

      const { data } = await api.post("/payments/create-order", { bookingId });

      const options = {
        key: data.keyId,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Student Library",
        description: `Seat Booking #${data.booking.seatNumber}`,
        order_id: data.order.id,
        prefill: {
          name: user?.fullName,
          email: user?.email,
          contact: user?.phone,
        },
        theme: { color: "#2f5ce0" },
        handler: async function (response) {
          try {
            await api.post("/payments/verify", {
              ...response,
              bookingId,
            });
            navigate(`/payment-success/${bookingId}`);
          } catch (err) {
            setError("Payment verification failed. Please contact support.");
          }
        },
        modal: {
          ondismiss: function () {
            setProcessing(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError(err.response?.data?.message || "Could not start payment");
      setProcessing(false);
    }
  };

  return (
    <StudentLayout title="Library Seat Booking">
      <div style={{ maxWidth: 420, margin: "30px auto" }}>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 13, color: "var(--text-dim)", marginBottom: 6 }}>Razorpay</div>
          <div className="card-title" style={{ fontSize: 16 }}>Library Seat Booking</div>
          <div className="stat-value accent-blue" style={{ fontSize: 32, margin: "10px 0 20px" }}>
            ₹{booking?.amount ?? "..."}
          </div>

          <div style={{ textAlign: "left", marginBottom: 18 }}>
            <div className="field-row" style={{ marginBottom: 4 }}>
              <span className="muted" style={{ fontSize: 12.5 }}>Seat Number</span>
              <span style={{ textAlign: "right", color: "var(--text-light)", fontWeight: 600 }}>{booking?.seatNumber}</span>
            </div>
            <div className="field-row" style={{ marginBottom: 4 }}>
              <span className="muted" style={{ fontSize: 12.5 }}>Date</span>
              <span style={{ textAlign: "right", color: "var(--text-light)", fontWeight: 600 }}>{booking?.date}</span>
            </div>
            <div className="field-row">
              <span className="muted" style={{ fontSize: 12.5 }}>Time Slot</span>
              <span style={{ textAlign: "right", color: "var(--text-light)", fontWeight: 600, fontSize: 12 }}>{booking?.timeSlot}</span>
            </div>
          </div>

          {error && <div className="error-text">{error}</div>}

          <button className="btn btn-primary btn-block" disabled={!booking || processing} onClick={payNow}>
            {processing ? "Processing..." : "Pay Now"}
          </button>
          <div className="muted" style={{ fontSize: 11, marginTop: 14 }}>
            Secured by Razorpay (Test Mode) — Use card 4111 1111 1111 1111, any future date & CVV
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}
