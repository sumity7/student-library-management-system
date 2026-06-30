const express = require("express");
const Seat = require("../models/Seat");
const Booking = require("../models/Booking");
const { protect } = require("../middleware/auth");

const router = express.Router();

const TIME_SLOTS = [
  "Morning (6 AM - 12 PM)",
  "Afternoon (12 PM - 6 PM)",
  "Evening (6 PM - 12 AM)",
];

// Ensure 30 seats exist
const ensureSeats = async () => {
  const count = await Seat.countDocuments();
  if (count === 0) {
    const seats = Array.from({ length: 30 }, (_, i) => ({ seatNumber: i + 1 }));
    await Seat.insertMany(seats);
  }
};

// @route GET /api/seats?date=YYYY-MM-DD&timeSlot=...
router.get("/", protect, async (req, res) => {
  try {
    await ensureSeats();
    const { date, timeSlot } = req.query;
    const seats = await Seat.find().sort({ seatNumber: 1 });

    let bookedSeatNumbers = [];
    if (date && timeSlot) {
      const bookings = await Booking.find({
        date,
        timeSlot,
        bookingStatus: "Active",
        paymentStatus: { $in: ["Paid", "Pending"] },
      });
      bookedSeatNumbers = bookings.map((b) => b.seatNumber);
    }

    const result = seats.map((s) => ({
      seatNumber: s.seatNumber,
      status:
        s.status === "Blocked"
          ? "Blocked"
          : bookedSeatNumbers.includes(s.seatNumber)
          ? "Booked"
          : "Available",
    }));

    res.json({ seats: result, timeSlots: TIME_SLOTS });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/slots", protect, (req, res) => {
  res.json({ timeSlots: TIME_SLOTS });
});

module.exports = router;
