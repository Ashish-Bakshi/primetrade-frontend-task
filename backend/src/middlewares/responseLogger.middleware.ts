import logger from "../config/logger";

export const responseLogger = (req: any, res: any, next: any) => {
  const oldSend = res.send;

  res.send = function (data : any) {
    const duration = Date.now() - req._startTime;

    logger.info(
      `RESPONSE ${req.correlationId} | ${req.method} ${req.originalUrl} | Status: ${res.statusCode} | Time: ${duration}ms`
    );

    return oldSend.apply(res, arguments as any);
  };

  next();
};
