import mongoose, { Document } from "mongoose";
import { Role } from "../types/enum.types.js";
import { IImage } from "../types/global.types.js";
import ImageSchema from "./image.model.js";

//* user interface
interface IUserDocument extends Document {
  full_name: string;
  email: string;
  password: string;
  profile_image?: IImage;
  phone?: string;
  role: Role;
}

//* user schema
const userSchema = new mongoose.Schema<IUserDocument>(
  {
    full_name: {
      type: String,
      required: [true, "full_name is required"],
      minLength: [3, "minimum 3 characters required"],
      maxLength: [100, "can not exceed 100 characters"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, "user already exists with provided email"],
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "password is required"],
    },
    role: {
      type: String,
      enum: Object.values(Role), // ["ADMIN","USER"]
      default: Role.USER, //? default user role
    },
    profile_image: {
      type: ImageSchema,
      default: null,
    },
    phone: String,
  },
  {
    timestamps: true,
  },
);

//* user model
const User = mongoose.model<IUserDocument>("user", userSchema);
export default User;
