import User from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";
import crypto from "crypto";

export const register = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ message: "All fields are required" });

  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters long" });
  }

  try {
    let assignedRole = "user";

    if (username === ENV.ADMIN_USERNAME && password === ENV.ADMIN_PASSWORD) {
      assignedRole = "admin";
    }

    const existingUser = await User.findOne({ username });

    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcryptjs.hash(password, 10);

    const newUser = new User({
      username,
      password: hashedPassword,
      role: assignedRole,
    });

    const savedUser = await newUser.save();

    return res
      .status(200)
      .json({ message: "User registered successfully", savedUser });
  } catch (error) {
    console.log("Error while registering user", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isPasswordValid = await bcryptjs.compare(password, user.password);

    if (!isPasswordValid)
      return res.status(400).json({ message: "Invalid credentials" });

    const jwtToken = jwt.sign({ userId: user._id }, ENV.JWT_SECRET_KEY, {
      expiresIn: ENV.JWT_SECRET_KEY_EXPIRES_IN,
    });

    res.cookie("authToken", jwtToken, {
      httpOnly: true,
      secure: ENV.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 14 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    console.log("Error while logging", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const forgotPassword = async (req, res) => {
  const { username } = req.body;
  try {
    const user = await User.findOne({ username });

    if (!user) return res.status(404).json({ message: "User not found" });

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = resetToken;

    await user.save();

    return res.status(200).json({ resetToken });
  } catch (error) {
    console.log("Error", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const confirmResetPassword = async (req, res) => {
  const { resetPasswordToken, newPassword } = req.body;

  try {
    const user = await User.findOne({ resetPasswordToken });

    if (!user)
      return res
        .status(404)
        .json({ message: "User not found or something went wrong" });

    const hashedPassword = await bcryptjs.hash(newPassword, 10);

    user.password = hashedPassword;

    user.resetPasswordToken = undefined;

    await user.save();

    return res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    console.log("Error", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const checkAuth = async (req, res) => {
  try {
    const user = req.user;
    return res.status(200).json({ message: "User is authenticated", user });
  } catch (error) {
    console.log("Error", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("authToken");
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("Logout Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
