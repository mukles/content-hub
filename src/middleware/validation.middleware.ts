import { NextFunction, Request, Response } from "express";
import { Schema } from "joi";
import { ApiResponse } from "../types/notice.types";

export const validateRequest = (schema: Schema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);

    if (error) {
      const response: ApiResponse<null> = {
        success: false,
        message: "Validation error",
        error: error.details[0].message,
      };
      return res.status(400).json(response);
    }

    next();
  };
};
