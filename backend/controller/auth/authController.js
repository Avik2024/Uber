const User = require("../../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/**
 * Signup Controller
 */
exports.signup = async (req, res) => {
  try {
    const { name, email, password, phone, role, location } = req.body;

    // Check if email is already registered
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use." });
    }

    // Hash the password securely
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      role,
      location,
    });

    await newUser.save();

    // Return user without password
    const { password: _, ...userWithoutPass } = newUser.toObject();
    res.status(201).json(userWithoutPass);
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).json({ error: "Something went wrong during signup." });
  }
};

/**
 * Signin Controller
 */
exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Load secret from env
    const JWT_SECRET = process.env.JWT_SECRET;
    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in environment variables.");
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    // Create JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Return user data (without password) + token
    const { password: _, ...userWithoutPass } = user.toObject();
    res.status(200).json({ user: userWithoutPass, token });
  } catch (err) {
    console.error("Signin error:", err.message);
    res.status(500).json({ error: "Something went wrong during signin." });
  }
};
