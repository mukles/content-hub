import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/database";
import noticeRoutes from "./routes/notice.route";
import { ApiResponse } from "./types/notice.types";

dotenv.config();

const app = express();
const PORT = 4000;

// Connect to MongoDB
connectDB();

app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  const response: ApiResponse<{ status: string; timestamp: string }> = {
    success: true,
    message: "Server is running",
    data: {
      status: "OK",
      timestamp: new Date().toISOString(),
    },
  };
  res.json(response);
});

// API routes
app.use("/api/notices", noticeRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("API is running");
});

// Error handling middleware (optional, can be expanded)
app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error(err.stack);
    res.status(500).json({ error: "Internal Server Error" });
  }
);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api/health`);
});

export default app;
