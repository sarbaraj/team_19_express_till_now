import bcrypt from "bcryptjs";
import CustomError from "./customError.util.js";

//* hash password
export const hashPassword = async (password: string) => {
  try {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  } catch (error) {
    console.error(error);
    throw new CustomError("something went wrong", 500);
  }
};

//* compare password
export const comparePassword = async (password: string, hash: string) => {
  try {
    return await bcrypt.compare(password, hash);
  } catch (error) {
    console.error(error);
    throw new CustomError("something went wrong", 500);
  }
};
