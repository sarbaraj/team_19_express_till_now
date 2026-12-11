import { NextFunction, Request, Response } from "express";
import User from "../models/user.model.js";
import CustomError from "../utils/customError.util.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.util.js";
import { generateJwtToken } from "../utils/jwt.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import ENV_CONFIG from "../config/env.config.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { uploadFileToCloud } from "../utils/cloudinary.util.js";

const folder = "/profile_images";

//*1. create account
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { full_name, email, password, phone } = req.body;
    const file = req.file;
    if (!password) {
      throw new CustomError("password is required", 400);
    }
    if (!email) {
      throw new CustomError("email is required", 400);
    }

    if (!full_name) throw new CustomError("full name is required", 400);

    //* create user
    const user = new User({ email, full_name, phone });

    //* hash user password
    const hash = await hashPassword(password);

    //* update user password to hash
    user.password = hash;
    //* upload profile image
    if (file) {
      const { path, public_id } = await uploadFileToCloud(file, folder);
      user.profile_image = {
        path,
        public_id,
      };
    }
    //* save user
    await user.save();

    const { password: __, ...userData } = user.toObject();

    //* success response
    sendSuccessResponse(res, {
      statusCode: 201,
      message: "user account created",
      data: userData,
    });
  } catch (error: any) {
    next(error);
  }
};

//*2. login
export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!password) {
    throw new CustomError("password is required", 400);
  }
  if (!email) {
    throw new CustomError("email is required", 400);
  }

  //* find user by email
  const user = await User.findOne({ email });

  if (!user) {
    throw new CustomError("credentials does not match", 400);
  }

  //* compare passwords
  // const isPasswordsMatched = user.password === password;
  const isPasswordsMatched = await comparePassword(password, user.password);

  if (!isPasswordsMatched) {
    throw new CustomError("credentials does not match", 400);
  }

  //* generate jwt token
  const access_token = generateJwtToken({
    _id: user._id,
    email: user.email,
    role: user.role,
    full_name: user.full_name,
  });

  //*
  const { password: __, ...userData } = user.toObject();

  //* set cookie header
  res.cookie("access_token", access_token, {
    httpOnly: ENV_CONFIG.NODE_ENV !== "development",
    secure: ENV_CONFIG.NODE_ENV !== "development",
    sameSite: ENV_CONFIG.NODE_ENV === "development" ? "lax" : "none",
    maxAge: Number(ENV_CONFIG.COOKIE_EXPIRES_IN) * 24 * 60 * 60 * 1000,
  });

  //* send success response
  sendSuccessResponse(res, {
    statusCode: 201,
    message: "login success",
    data: {
      user: userData,
      access_token,
    },
  });
});

//*3. change password
export const changePassword = asyncHandler(async (req, res) => {
  const { old_password, new_password } = req.body;
  const { email, _id } = req.user; //? form authentication middleware => req.user = {}

  if (!new_password) {
    throw new CustomError("new password is required", 400);
  }

  if (!old_password) {
    throw new CustomError("old password is required", 400);
  }

  //* find user by email
  const user = await User.findOne({ email, _id });

  if (!user) {
    throw new CustomError("Account not found", 404);
  }

  //* compare old password

  const isPassMatched = await comparePassword(old_password, user.password);
  if (!isPassMatched) {
    throw new CustomError("incorrect old password", 400);
  }

  //* hash new password
  const hash = await hashPassword(new_password);

  user.password = hash;

  //* save user
  await user.save();

  //* success response
  sendSuccessResponse(res, {
    statusCode: 201,
    message: "password updated successfully",
    data: null,
  });
});

//*4. get profile
export const getProfile = asyncHandler(async (req, res) => {
  const id = req.params.id;

  //* find user  by id
  const user = await User.findOne({ _id: id }).select("-password");

  if (!user) {
    throw new CustomError("profile not found", 404);
  }

  // * success response
  sendSuccessResponse(res, {
    statusCode: 200,
    message: "profile fetched",
    data: null,
  });
});

//*5. forgot password
