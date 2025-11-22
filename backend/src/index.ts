import express from 'express';
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./config/db";
import logger from "./config/logger";
import { requestLogger } from "./middlewares/requestLogger.middleware";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import { responseLogger } from "./middlewares/responseLogger.middleware";
import { correlationId } from "./middlewares/correlationId.middleware";
import authRoutes from "./routes/auth.route";
import noteRoutes from "./routes/note.route";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 3000;


app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json());

app.use(correlationId);
app.use(requestLogger);
app.use(responseLogger);

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.use(errorHandler);

app.use((err: any, req: any, res: any, next: any) => {
  logger.error(err.message || "Server error");
  res.status(err.statusCode || 500).json({ error: err.message });
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    logger.error("Failed to start server: " + err);
    process.exit(1);
  }
};

startServer();