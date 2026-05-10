const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth");

const {
  createTransaction,
  getTransactions
} = require("../controllers/TransactionController");

router.post("/", authMiddleware, createTransaction);

router.get("/", authMiddleware, getTransactions);

module.exports = router;