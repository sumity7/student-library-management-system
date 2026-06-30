const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    category: { type: String, required: true },
    quantity: { type: Number, default: 1 },
    available: { type: Boolean, default: true },
    isDigital: { type: Boolean, default: false },
    fileUrl: { type: String, default: "" }, // for digital library downloads
    fileSize: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
