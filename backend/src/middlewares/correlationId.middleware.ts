import { v4 as uuid } from "uuid";

export const correlationId = (req: any, res: any, next: any) => {
  req.correlationId = uuid();
  res.setHeader("X-Correlation-ID", req.correlationId);
  next();
};
