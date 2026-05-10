const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const transactionRoutes = require("./routes/TransactionRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();   // ✅ app must be created first

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/shadowbank")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});