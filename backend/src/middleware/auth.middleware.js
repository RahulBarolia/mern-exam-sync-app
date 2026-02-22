import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";
import User from "../models/user.model.js";

export const authMiddleware = async (req, res, next) => {
  const authToken = req.cookies.authToken;

  if (!authToken)
    return res.status(401).json({ message: "Unauthorized: No token provided" });

  try {
    const decoded = jwt.verify(authToken, ENV.JWT_SECRET_KEY);

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    req.user = user;

    next();
  } catch (error) {
    console.log("Auth middleware error", error.message);
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Session expired, Login again" });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Invalid token or login again" });
    }

    return res.status(500).json({ message: "Internal server error" });
  }
};

export const adminOnly = async (req, res, next) => {
  try {
    if (!req.user)
      return res.status(401).json({ message: "Unauthorized: Please login" });
    if (req.user.role === "admin") {
      next();
    } else {
      return res.status(400).json({ message: "Admin access only" });
    }
  } catch (error) {
    console.log("Admin middleware error", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
