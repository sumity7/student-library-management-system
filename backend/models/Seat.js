const mongoose = require("mongoose");

const seatSchema = new mongoose.Schema(
  {
    seatNumber: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Available", "Booked", "Blocked"],
      default: "Available",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Seat", seatSchema);
