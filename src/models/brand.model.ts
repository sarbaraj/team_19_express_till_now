import mongoose, { Document } from "mongoose";
import { IImage } from "../types/global.types.js";
import ImageSchema from "./image.model.js";

//* brand interface
export interface IBrandDocument extends Document {
  name: string;
  logo: IImage;
  description?: string;
}

const brandSchema = new mongoose.Schema<IBrandDocument>(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      unique: [true, "name must be unique"],
      trim: true,
    },
    logo: {
      type: ImageSchema,
      required: [true, "logo is  required"],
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

//* Brand model */
const Brand = mongoose.model<IBrandDocument>("brand", brandSchema);

export default Brand;
