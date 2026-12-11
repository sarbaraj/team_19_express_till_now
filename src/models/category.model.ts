import mongoose, { Document } from "mongoose";
import { IImage } from "../types/global.types.js";
import ImageSchema from "./image.model.js";

//* category interface
export interface ICategoryDocument extends Document {
  name: string;
  image: IImage;
  description?: string;
}

const categorySchema = new mongoose.Schema<ICategoryDocument>(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      unique: [true, "name must be unique"],
      trim: true,
    },
    image: {
      type: ImageSchema,
      required: [true, "image is  required"],
    },
    description: {
      type: String,
      required: [true, "description is  required"],
      minLength: [50, "description must be at least 50 characters long"],
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

//* category model */
const Category = mongoose.model<ICategoryDocument>("category", categorySchema);

export default Category;
