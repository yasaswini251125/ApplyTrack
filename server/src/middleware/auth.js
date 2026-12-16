import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const protect = asyncHandler(async (req, res, next) => {
  const token = req.cookies.applytrack_token;
  if (!token) return res.status(401).json({ success: false, message: "Please log in to continue." });

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ success: false, message: "Your session is invalid or expired. Please log in again." });
  }

  const user = await User.findById(decoded.userId).select("_id name email");
  if (!user) return res.status(401).json({ success: false, message: "Account not found." });
  req.user = user;
  next();
});
