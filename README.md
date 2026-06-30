# Student Library Management System

Full-stack MERN application (MongoDB, Express, React, Node.js) matching the provided UI design, with real Razorpay test-mode payment integration. Includes all 20 screens: public site, student portal, and admin panel.

## Screens included

**Public / Auth:** Home, Register, Login, Admin Login
**Student:** Dashboard, Book Seat, Payment (Razorpay), Payment Success, My Bookings, Books, Digital Library, Payments, Announcements, Library Rules, Contact Us, Profile
**Admin:** Dashboard (charts), Manage Books, Manage Students, Manage Bookings, Announcements, Reports & Analytics

## Tech Stack

- **Frontend:** React 18, React Router, Vite, Axios, Recharts
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, bcrypt
- **Payments:** Razorpay (Test Mode)

## Project Structure

```
student-library/
├── backend/          Express API server
│   ├── config/        DB connection
│   ├── middleware/     JWT auth middleware
│   ├── models/         Mongoose schemas (User, Book, Seat, Booking, Announcement, Message)
│   ├── routes/         API routes
│   ├── seed.js          Seeds admin user, demo student, books, seats, announcements
│   └── server.js
└── frontend/         React app (Vite)
    └── src/
        ├── api/         Axios client
        ├── components/  Layouts, ProtectedRoute, Toast
        ├── context/     Auth context
        └── pages/        All 20 screens (admin pages under pages/admin)
```

## Setup Instructions

### 1. Prerequisites
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas connection string)
- A free Razorpay account in **Test Mode** → https://dashboard.razorpay.com/app/keys

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and fill in:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string
- `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` — from your Razorpay Test Mode dashboard

Seed the database with an admin account, a demo student, sample books, 30 seats, and announcements:

```bash
node seed.js
```

This creates:
- **Admin login:** `admin@gmail.com` / `admin123`
- **Demo student login:** `sumit@example.com` / `student123`

Start the API server:

```bash
npm run dev    # uses nodemon, or
npm start
```

The API runs on `http://localhost:5000`.

### 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:
- `VITE_API_URL` — should match your backend, e.g. `http://localhost:5000/api`
- `VITE_RAZORPAY_KEY_ID` — same key as backend (optional, the backend already returns it at checkout time)

Start the dev server:

```bash
npm run dev
```

Visit `http://localhost:5173`.

### 4. Testing Razorpay payments (Test Mode)

When you reach the Pay Now screen, use Razorpay's official test card:
- Card number: `4111 1111 1111 1111`
- Expiry: any future date
- CVV: any 3 digits
- For UPI test payments, use `success@razorpay`

No real money is charged in Test Mode.

## Flow Overview

1. A student registers or logs in → lands on the **Dashboard**.
2. **Book Seat** → pick a date, time slot, and an available seat from the live seat map → creates a "Pending" booking.
3. Redirects to the **Payment** screen → Razorpay Checkout opens → on success, the backend verifies the payment signature and marks the booking **Paid**.
4. **Payment Success** screen shows the receipt; booking now appears in **My Bookings** and **Payments**.
5. Students can browse **Books**, download from the **Digital Library**, read **Announcements** and **Library Rules**, edit their **Profile**, and reach the library via **Contact Us**.
6. Admins log in separately at `/admin/login` and manage **Books**, **Students** (including membership tier), **Bookings**, **Announcements**, and view **Reports & Analytics** with charts.

## Notes

- Seat availability is computed live per date + time slot, so the same physical seat can be booked in different slots on different days.
- All protected routes require a JWT bearer token, validated server-side; admin-only routes additionally check `role === "admin"`.
- This is a learning/demo-grade project — for production use, add rate limiting, input validation hardening, HTTPS, and environment-specific secrets management.
