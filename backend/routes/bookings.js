const express = require("express");
const Booking = require("../models/Booking");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

const genBookingCode = () =>
  "SLB" + Math.floor(100000 + Math.random() * 900000);

// @route POST /api/bookings  - create a pending booking before payment
router.post("/", protect, async (req, res) => {
  try {
    const { seatNumber, date, timeSlot, amount } = req.body;
    if (!seatNumber || !date || !timeSlot) {
      return res.status(400).json({ message: "seatNumber, date and timeSlot are required" });
    }

    const conflict = await Booking.findOne({
      seatNumber,
      date,
      timeSlot,
      bookingStatus: "Active",
      paymentStatus: { $in: ["Paid", "Pending"] },
    });
    if (conflict) {
      return res.status(400).json({ message: "This seat is already booked for the selected slot" });
    }

    const booking = await Booking.create({
      bookingCode: genBookingCode(),
      user: req.user._id,
      seatNumber,
      date,
      timeSlot,
      amount: amount || 50,
      paymentStatus: "Pending",
      bookingStatus: "Active",
    });

    res.status(201).json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/bookings/my
router.get("/my", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/bookings/today/summary - student dashboard "today's booking"
router.get("/today/summary", protect, async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const booking = await Booking.findOne({
      user: req.user._id,
      date: today,
      bookingStatus: "Active",
    }).sort({ createdAt: -1 });
    res.json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/bookings  (admin - all bookings)
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find().populate("user", "fullName email").sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route DELETE /api/bookings/:id - cancel
router.delete("/:id", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }
    booking.bookingStatus = "Cancelled";
    await booking.save();
    res.json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
