import { Request, Response } from "express";
import Brand from "../models/brand.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import CustomError from "../utils/customError.util.js";
import {
  deleteFileFormCloud,
  uploadFileToCloud,
} from "../utils/cloudinary.util.js";

const upload_folder = "/categories";

//! getAll
export const getAll = asyncHandler(async (_: Request, res: Response) => {
  const filter = {};

  const brands = await Brand.find(filter);

  //* send success response
  sendSuccessResponse(res, {
    data: brands,
    message: "brands fetched successfully",
    statusCode: 200,
  });
});

//! getById
export const getById = asyncHandler(async (req: Request, res: Response) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    // res.status(404);
    throw new CustomError("Brand not found", 404);
  }

  //* send success response
  sendSuccessResponse(res, {
    data: brand,
    message: "Brand fetched successfully",
    statusCode: 200,
  });
});

//! create
export const create = asyncHandler(async (req: Request, res: Response) => {
  const { name, description } = req.body;
  const file = req.file;

  if (!file) {
    throw new CustomError("logo is required", 400);
  }

  const brand = new Brand({ name, description });

  //* upload logo to cloud
  const { path, public_id } = await uploadFileToCloud(file, upload_folder);

  brand.logo = {
    path,
    public_id,
  };

  //* save brand
  await brand.save();

  //* send success response
  sendSuccessResponse(res, {
    message: "Brand created successfully",
    statusCode: 200,
    data: brand,
  });
});

//! update
export const update = asyncHandler(async (req: Request, res: Response) => {
  const { name, description } = req.body;
  const file = req.file;

  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    throw new CustomError("Brand not found", 404);
  }

  if (name) brand.name = name;
  if (description) brand.description = description;

  if (file) {
    //* upload new logo
    const { path, public_id } = await uploadFileToCloud(file, upload_folder);

    //* delete old logo
    await deleteFileFormCloud(brand.logo.public_id);

    //* assign new logo
    brand.logo = {
      public_id,
      path,
    };
  }

  //*  save brand
  await brand.save();

  //* send success response
  sendSuccessResponse(res, {
    message: "Brand updated successfully",
    statusCode: 200,
    data: brand,
  });
});

//! delete
export const remove = asyncHandler(async (req: Request, res: Response) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    throw new CustomError("Brand not found", 404);
  }

  //* delete brand logo
  await deleteFileFormCloud(brand.logo.public_id);

  //* delete brand from database
  await brand.deleteOne();

  //* send success response
  sendSuccessResponse(res, {
    message: "Brand deleted successfully",
    data: brand,
    statusCode: 200,
  });
});
