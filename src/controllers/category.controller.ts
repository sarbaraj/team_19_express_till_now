import { Request, Response } from "express";
import Category from "../models/category.model.js";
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

  const categories = await Category.find(filter);

  //   res.status(200).json({
  //     message: "Categories fetched successfully",
  //     status: "success",
  //     data: categories,
  //   });
  //* send success response
  sendSuccessResponse(res, {
    data: categories,
    message: "Categories fetched successfully",
    statusCode: 200,
  });
});

//! getById
export const getById = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    // res.status(404);
    throw new CustomError("Category not found", 404);
  }

  //* send success response
  sendSuccessResponse(res, {
    data: category,
    message: "Category fetched successfully",
    statusCode: 200,
  });
});

//! create
export const create = asyncHandler(async (req: Request, res: Response) => {
  const { name, description } = req.body;
  const file = req.file;

  if (!file) {
    throw new CustomError("image is required", 400);
  }

  const category = new Category({ name, description });

  //* upload image to cloud
  const { path, public_id } = await uploadFileToCloud(file, upload_folder);

  category.image = {
    path,
    public_id,
  };

  //* save category
  await category.save();

  //* send success response
  sendSuccessResponse(res, {
    message: "Category created successfully",
    statusCode: 200,
    data: category,
  });
});

//! update
export const update = asyncHandler(async (req: Request, res: Response) => {
  const { name, description } = req.body;
  const file = req.file;

  const category = await Category.findById(req.params.id);

  if (!category) {
    throw new CustomError("Category not found", 404);
  }

  if (name) category.name = name;
  if (description) category.description = description;

  if (file) {
    //* upload new image
    const { path, public_id } = await uploadFileToCloud(file, upload_folder);

    //* delete old image
    await deleteFileFormCloud(category.image.public_id);

    //* assign new image
    category.image = {
      public_id,
      path,
    };
  }

  //*  save category
  await category.save();

  //* send success response
  sendSuccessResponse(res, {
    message: "Category updated successfully",
    statusCode: 200,
    data: category,
  });
});

//! delete
export const remove = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    throw new CustomError("Category not found", 404);
  }

  //* delete category image
  await deleteFileFormCloud(category.image.public_id);

  //* delete category from database
  await category.deleteOne();

  //* send success response
  sendSuccessResponse(res, {
    message: "Category deleted successfully",
    data: category,
    statusCode: 200,
  });
});
