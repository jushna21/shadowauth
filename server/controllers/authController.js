const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// LOGIN

exports.login = async (req, res) => {

  const { email, password } = req.body;

  try {

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(

      { id: user._id },

      "shadowauth_secret",

      { expiresIn: "1h" }

    );

    res.json({

      message: "Login successful",

      token

    });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};