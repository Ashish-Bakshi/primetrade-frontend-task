import jwt from "jsonwebtoken";
import User from "../models/user.model";
import logger from "../config/logger";

export const protect = async (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    logger.warn(
      `AUTH FAIL ${req.correlationId} | Missing token | IP: ${req.ip}`
    );
    return res.status(401).json({ error: "Unauthorized: Missing token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      logger.warn(
        `AUTH FAIL ${req.correlationId} | Token valid but user not found`
      );
      return res.status(401).json({ error: "Unauthorized" });
    }

    logger.debug(
      `AUTH OK ${req.correlationId} | User: ${req.user._id}`
    );

    next();
  } catch (err: any) {
    logger.warn(
      `AUTH FAIL ${req.correlationId} | Invalid token: ${err.message}`
    );
    return res.status(401).json({ error: "Unauthorized: Invalid token" });
  }
};
