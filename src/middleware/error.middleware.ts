import { NextFunction, Request, Response } from "express";
import { ApiResponse } from "../types/notice.types";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err.stack);

  let statusCode = 500;
  let message = "Internal server error";

  // Mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation error";
  }

  // Mongoose duplicate key error
  if (err.name === "MongoServerError" && (err as any).code === 11000) {
    statusCode = 400;
    message = "Duplicate entry";
  }

  // Mongoose cast error
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  }

  const response: ApiResponse<null> = {
    success: false,
    message,
    error: process.env.NODE_ENV === "production" ? undefined : err.message,
  };

  res.status(statusCode).json(response);
};
