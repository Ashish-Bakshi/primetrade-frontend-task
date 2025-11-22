// 

import logger from "../config/logger";

export const errorHandler = (err: any, req: any, res: any, next: any) => {
  logger.error(
    `ERROR ${req.correlationId} | ${req.method} ${req.originalUrl} | Message: ${err.message} | Stack: ${err.stack}`
  );

  res
    .status(err.statusCode || 500)
    .json({ error: err.message || "Internal Server Error" });
};
