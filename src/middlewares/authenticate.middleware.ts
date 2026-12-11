import { NextFunction, Request, Response } from "express";
import CustomError from "../utils/customError.util.js";
import { verifyToken } from "../utils/jwt.util.js";
import { Role } from "../types/enum.types.js";

const authenticate = (roles?: Role[]) => {
  return (req: Request, _: Response, next: NextFunction) => {
    try {
      const access_token = req.cookies["access_token"];

      if (!access_token) {
        throw new CustomError("unauthorized, token required", 401);
      }

      if (access_token.split(".").length !== 3) {
        throw new CustomError("unauthorized, invalid token", 401);
      }

      //* verify access token
      const decoded_data = verifyToken(access_token);
      console.log(decoded_data);

      if (!decoded_data) {
        throw new CustomError("unauthorized, invalid token", 401);
      }
      //* check user role permission
      if (roles && roles.length > 0 && !roles.includes(decoded_data.role)) {
        throw new CustomError("unauthorized, access denied", 403);
      }

      req.user = {
        _id: decoded_data._id,
        email: decoded_data.email,
        role: decoded_data.role,
        full_name: decoded_data.full_name,
      };

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default authenticate;
