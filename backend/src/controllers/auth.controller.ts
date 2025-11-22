import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/user.model";
import Note from "../models/note.model";
import { generateToken } from "../utils/generateToken";
import logger from "../config/logger";

// Register new user
export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  logger.info(`REGISTER attempt: ${email}`);

  if (await User.findOne({ email })) {
    logger.warn(`REGISTER failed (email exists): ${email}`);
    return res.status(400).json({ error: "Email already in use" });
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });

  logger.info(`REGISTER success: ${user._id}`);

  const token = generateToken(user._id.toString());
  res.json({ token, user });
};

// Login user
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  logger.info(`LOGIN attempt: ${email}`);

  const user = await User.findOne({ email });
  if (!user) {
    logger.warn(`LOGIN failed (invalid email): ${email}`);
    return res.status(400).json({ error: "Invalid credentials" });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    logger.warn(`LOGIN failed (wrong password): ${email}`);
    return res.status(400).json({ error: "Invalid credentials" });
  }

  logger.info(`LOGIN success: ${user._id}`);

  const token = generateToken(user._id.toString());
  res.json({ token, user });
};

// Get user profile
export const getProfile = async (req: any, res: Response) => {
  try {
    logger.info(`ACTION ${req.correlationId} | Fetch Profile | User: ${req.user._id}`);

    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      logger.warn(`PROFILE FAIL ${req.correlationId} | User not found: ${req.user._id}`);
      return res.status(404).json({ error: "User not found" });
    }

    logger.info(`SUCCESS ${req.correlationId} | Profile fetched: ${req.user._id}`);
    res.json(user);

  } catch (err: any) {
    logger.error(`FAIL ${req.correlationId} | Fetch Profile Error: ${err.message}`);
    throw err;
  }
};

// Update user profile
export const updateProfile = async (req: any, res: Response) => {
  try {
    logger.info(`ACTION ${req.correlationId} | Update Profile | User: ${req.user._id}`);

    const { name, email, password } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      logger.warn(`PROFILE UPDATE FAIL ${req.correlationId} | User not found`);
      return res.status(404).json({ error: "User not found" });
    }

    if (name) user.name = name;
    if (email) user.email = email;

    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();

    logger.info(`SUCCESS ${req.correlationId} | Profile updated: ${user._id}`);

    const updatedUser = await User.findById(user._id).select("-password")
    res.json(updatedUser);

  } catch (err: any) {
    logger.error(`FAIL ${req.correlationId} | Update Profile Error: ${err.message}`);
    throw err;
  }
};

// Delete user profile
export const deleteProfile = async (req: any, res: Response) => {
  try {
    logger.info(
      `ACTION ${req.correlationId} | Delete Profile | User: ${req.user._id}`
    );

    // Delete the user's notes first (optional, but cleaner)
    await Note.deleteMany({ user: req.user._id });

    // Delete the user
    await User.findByIdAndDelete(req.user._id);

    logger.info(
      `SUCCESS ${req.correlationId} | Profile Deleted: ${req.user._id}`
    );

    res.json({ success: true, message: "Account deleted successfully" });
  } catch (err: any) {
    logger.error(
      `FAIL ${req.correlationId} | Delete Profile Error: ${err.message}`
    );
    throw err;
  }
};

