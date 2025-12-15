// --- 1. IMPORT MODULES ---
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const connectDB = require('./models/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const errorHandler = require('./middleware/errorMiddleware');



// --- 2. LOAD .ENV ---
dotenv.config();

// --- 3. INIT APP ---
const app = express();

// --- 4. CONNECT MONGODB ---
connectDB();

// --- 5. MIDDLEWARE ---

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- 6. ROUTES ---
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/orders', orderRoutes);   // ✔ đặt đúng vị trí

// routes ở trên
app.use(errorHandler);

// --- 7. BASE ROUTE ---
app.get('/', (req, res) => {
  res.status(200).json({
    message: "Welcome to Backend API",
    status: "Server is running",
    database_status:
      mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
  });
});

// --- 8. START SERVER ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log("Waiting for MongoDB connection...");
});
