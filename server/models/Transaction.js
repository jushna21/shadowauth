const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({

  userId: String,

  amount: Number,

  device: String,

  location: String,

  mouseMovement: Number,

  keystrokes: Number,

  idleTime: Number,
  
  typingSpeed: Number,

  riskLevel: {
    type: String,
    default: "Low"
  },

  driftDetected: {
    type: Boolean,
    default: false
  },

  trustScore: {
    type: Number,
    default: 100
  }

}, { timestamps: true });

module.exports = mongoose.model("Transaction", transactionSchema);