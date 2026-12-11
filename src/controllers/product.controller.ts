import Product from "../models/product.model.js";
import { IImage } from "../types/global.types.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { uploadFileToCloud } from "../utils/cloudinary.util.js";
import CustomError from "../utils/customError.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";

const upload_folder = "products";

//* get all
export const getAll = asyncHandler(async (req, res) => {
  const filter = {};

  const products = await Product.find(filter);

  sendSuccessResponse(res, {
    message: "products fetched",
    statusCode: 200,
    data: products,
  });
});

//* get by Id

//* create
export const create = asyncHandler(async (req, res) => {
  // files
  const { cover_image, images } = req.files as {
    cover_image: Express.Multer.File[];
    images: Express.Multer.File[];
  };
  //req.body
  const {
    name,
    description,
    stock,
    discount,
    brand,
    category,
    is_new_arrival,
    is_featured,
  } = req.body;
  if (!name) throw new CustomError("name is required", 400);
  if (!description) throw new CustomError("description is required", 400);
  if (!stock) throw new CustomError("stock is required", 400);
  if (!brand) throw new CustomError("brand is required", 400);
  if (!category) throw new CustomError("category is required", 400);

  if (!cover_image[0]) throw new CustomError("cover image is required", 400);
  if (images.length <= 2)
    throw new CustomError("at least 3 images required", 400);

  const product = new Product({
    name,
    description,
    stock,
    discount,
    brand,
    category,
    is_new_arrival,
    is_featured,
  });

  //* upload cover image
  const cover = await uploadFileToCloud(cover_image[0], upload_folder);
  product.cover_image = cover;

  //* upload images
  const image_promises = images.map((file) =>
    uploadFileToCloud(file, upload_folder),
  );

  //* allSettled
  const settled_promise = await Promise.allSettled(image_promises);
  const image_url: IImage[] = settled_promise
    .filter((res) => (res.status = "fulfilled"))
    .map((img: any) => img.value);

  product.images = image_url;
  //* save product

  await product.save();

  //* send success response
  sendSuccessResponse(res, {
    message: "product created",
    statusCode: 201,
    data: product,
  });
});

//* update

//* delete

//* get by category

//* get by brand

//* get all new arrivals

//* get all featured
