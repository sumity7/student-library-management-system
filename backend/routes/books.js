const express = require("express");
const Book = require("../models/Book");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// @route GET /api/books?search=&digital=true
router.get("/", protect, async (req, res) => {
  try {
    const { search, digital } = req.query;
    const filter = {};
    if (digital === "true") filter.isDigital = true;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }
    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json({ books });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route POST /api/books (admin)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route PUT /api/books/:id (admin)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route DELETE /api/books/:id (admin)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
