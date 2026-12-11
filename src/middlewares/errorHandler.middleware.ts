import { NextFunction, Request, Response } from "express";
import ENV_CONFIG from "../config/env.config.js";

export const errorHandler = (
  error: any,
  _: Request,
  res: Response,
  __: NextFunction,
) => {
  const statusCode = error?.statusCode ?? 500;
  const message = error?.message ?? "Internal server error";
  const status = error?.status ?? "ERROR";
  const success = error?.success ?? false;

  //* send error response
  res.status(statusCode).json({
    message,
    status,
    data: null,
    success,
    stack: ENV_CONFIG.NODE_ENV === "development" ? error?.stack : null,
  });
};
