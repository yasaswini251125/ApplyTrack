import bcrypt from "bcryptjs";
import { z } from "zod";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { setAuthCookie, signToken } from "../utils/token.js";

const registerSchema = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(72)
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1).max(72)
});

export const register = asyncHandler(async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success: false, message: parsed.error.issues[0].message });

  const { name, email, password } = parsed.data;
  const normalizedEmail = email.toLowerCase();
  if (await User.exists({ email: normalizedEmail })) {
    return res.status(409).json({ success: false, message: "An account with this email already exists." });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email: normalizedEmail, password: hashedPassword });
  setAuthCookie(res, signToken(user._id.toString()));

  res.status(201).json({
    success: true,
    user: { id: user._id, name: user.name, email: user.email }
  });
});

export const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success: false, message: "Enter a valid email and password." });

  const user = await User.findOne({ email: parsed.data.email.toLowerCase() }).select("+password");
  const valid = user && await bcrypt.compare(parsed.data.password, user.password);
  if (!valid) return res.status(401).json({ success: false, message: "Invalid email or password." });

  setAuthCookie(res, signToken(user._id.toString()));
  res.json({ success: true, user: { id: user._id, name: user.name, email: user.email } });
});

export const logout = (req, res) => {
  res.clearCookie("applytrack_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/"
  });
  res.json({ success: true, message: "Logged out successfully." });
};

export const me = (req, res) => {
  res.json({ success: true, user: { id: req.user._id, name: req.user.name, email: req.user.email } });
};
