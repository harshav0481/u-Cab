// server.js
// Entry point for the Ucab backend server

const path = require('path');
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Route imports
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const driverRoutes = require('./routes/driverRoutes');
const adminRoutes = require('./routes/adminRoutes');
const rideRoutes = require('./routes/rideRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const couponRoutes = require('./routes/couponRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const supportRoutes = require('./routes/supportRoutes');

// Connect to MongoDB
connectDB();

const app = express();

// ------------------ Global Middleware ------------------
app.use(cors());
app.use(express.json()); // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse form-urlencoded bodies

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev')); // request logger for development
}

// Serve uploaded files (driver documents, profile pictures, etc.)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ------------------ Health Check ------------------
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Ucab API is running 🚕' });
});

// ------------------ API Routes ------------------
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/rides', rideRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/support', supportRoutes);

// ------------------ Error Handling ------------------
app.use(notFound);
app.use(errorHandler);

// ------------------ Start Server ------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Ucab server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
