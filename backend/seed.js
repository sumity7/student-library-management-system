require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");
const Book = require("./models/Book");
const Seat = require("./models/Seat");
const Announcement = require("./models/Announcement");

const run = async () => {
  await connectDB();

  // Admin
  const adminEmail = "admin@gmail.com";
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      fullName: "Library Admin",
      email: adminEmail,
      phone: "9999999999",
      password: await bcrypt.hash("admin123", 10),
      role: "admin",
    });
    console.log("Admin created:", adminEmail, "password: admin123");
  } else {
    console.log("Admin already exists:", adminEmail);
  }

  // Demo student
  const studentEmail = "sumit@example.com";
  let student = await User.findOne({ email: studentEmail });
  if (!student) {
    student = await User.create({
      fullName: "Sumit Yadav",
      email: studentEmail,
      phone: "9876543210",
      college: "ABC College",
      course: "B.Tech CSE",
      password: await bcrypt.hash("student123", 10),
      role: "student",
      membership: "Premium",
      membershipActive: true,
    });
    console.log("Demo student created:", studentEmail, "password: student123");
  }

  // Seats
  const seatCount = await Seat.countDocuments();
  if (seatCount === 0) {
    const seats = Array.from({ length: 30 }, (_, i) => ({ seatNumber: i + 1 }));
    await Seat.insertMany(seats);
    console.log("30 seats created");
  }

  // Books
  const bookCount = await Book.countDocuments();
  if (bookCount === 0) {
    await Book.insertMany([
      { title: "Java Programming", author: "James Gosling", category: "Programming", quantity: 25, isDigital: true, fileSize: "4.2 MB" },
      { title: "Node.js Essentials", author: "Ethan Brown", category: "Programming", quantity: 18, isDigital: true, fileSize: "3.5 MB" },
      { title: "DBMS Notes", author: "Abraham Silberschatz", category: "DBMS", quantity: 20, isDigital: true, fileSize: "3.2 MB" },
      { title: "Operating System", author: "William Stallings", category: "Computer Science", quantity: 15, isDigital: true, fileSize: "4.1 MB" },
      { title: "Computer Networks", author: "Andrew Tanenbaum", category: "Networking", quantity: 12, isDigital: true, fileSize: "2.8 MB" },
      { title: "Data Structures", author: "Mark Allen Weiss", category: "Computer Science", quantity: 22, isDigital: true, fileSize: "3.9 MB" },
    ]);
    console.log("Sample books created");
  }

  // Announcements
  const annCount = await Announcement.countDocuments();
  if (annCount === 0) {
    await Announcement.insertMany([
      { title: "Holiday on 15 August", type: "info", date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) },
      { title: "New Books Added to Digital Library", type: "success", date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) },
      { title: "Library Open till 10 PM", type: "info", date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) },
      { title: "Exam Preparation Hall Available", type: "alert", date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) },
    ]);
    console.log("Sample announcements created");
  }

  console.log("Seeding complete.");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
