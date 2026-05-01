const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("./user.model");

// 🔐 Register Service
const registerUserService = async (payload) => {
  const { fullName, email, password } = payload;

  // Check existing user
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists with this email");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = await User.create({
    fullName,
    email,
    password: hashedPassword,
  });

  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
  };
};

// 🔑 Login Service
const loginUserService = async (payload) => {
  const { email, password } = payload;

  // Find user
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }

  // Compare password
  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    throw new Error("Invalid credentials");
  }

  // Create token
  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  };
};

module.exports = {
  registerUserService,
  loginUserService,
};