const Transaction = require("../models/Transaction");

exports.createTransaction = async (req, res) => {
  try {

    const {
      userId,
      amount,
      device,
      location,
      mouseMovement = 0,
      keystrokes = 0,
      idleTime = 0,
      typingSpeed = 0
    } = req.body;

    let riskLevel = "Low";
    let driftDetected = false;

    // 🧠 Get last transaction
    const last = await Transaction
      .findOne({ userId })
      .sort({ createdAt: -1 });

    // 🧠 Get last 3 transactions for baseline
    const history = await Transaction
      .find({ userId })
      .sort({ createdAt: -1 })
      .limit(3);

    // 🧠 Calculate baseline typing speed
    let avgTypingSpeed = 0;

    if (history.length > 0) {
      const total = history.reduce(
        (sum, t) => sum + (t.typingSpeed || 0),
        0
      );
      avgTypingSpeed = total / history.length;
    }

    let trustScore = last ? last.trustScore : 100;

    // 💰 Amount risk
    if (amount > 10000) {
      riskLevel = "High";
      trustScore -= 20;
    } else if (amount > 5000) {
      riskLevel = "Medium";
      trustScore -= 10;
    }

    // 🔥 SMART TYPING DRIFT DETECTION
    if (avgTypingSpeed > 0) {

      const diff = Math.abs(typingSpeed - avgTypingSpeed);

      // Major deviation
      if (diff > 1.5) {
        driftDetected = true;
        trustScore -= 30;
      }

      // Too slow
      if (typingSpeed < avgTypingSpeed * 0.5) {
        driftDetected = true;
        trustScore -= 20;
      }

      // Too fast
      if (typingSpeed > avgTypingSpeed * 2) {
        driftDetected = true;
        trustScore -= 20;
      }

    }

    // 💤 Idle time
    if (idleTime > 5) {
      driftDetected = true;
      trustScore -= 20;
    }

    // 🖱 Mouse behavior
    if (mouseMovement < 20) {
      trustScore -= 10;
    }

    // 🔍 Compare with last behavior
    if (last) {

      if (last.device !== device) {
        driftDetected = true;
        trustScore -= 20;
      }

      if (last.location !== location) {
        driftDetected = true;
        trustScore -= 20;
      }

      if (
        last.mouseMovement &&
        Math.abs(last.mouseMovement - mouseMovement) > 50
      ) {
        driftDetected = true;
        trustScore -= 10;
      }
    }

    // 🚫 Prevent negative
    if (trustScore < 0) trustScore = 0;

    // 🚨 Final risk decision
    if (trustScore < 40) {
      riskLevel = "High";
    }

    const transaction = new Transaction({
      userId,
      amount,
      device,
      location,
      mouseMovement,
      keystrokes,
      idleTime,
      typingSpeed,
      riskLevel,
      driftDetected,
      trustScore
    });

    const saved = await transaction.save();

    res.status(201).json(saved);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};