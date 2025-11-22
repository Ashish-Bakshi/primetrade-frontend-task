import logger from "../config/logger";
import { Request, Response, NextFunction } from "express";

export const requestLogger = (req: any, res: Response, next: NextFunction) => {
  logger.info(`REQUEST: ${req.correlationId} | ${req.method} ${req.originalUrl} | User: ${req.user?._id || "guest"}`);
  next();
};
