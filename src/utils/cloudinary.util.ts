import cloudinary from "../config/cloudinary.config.js";
import fs from "fs";

//* upload file to cloudinary
export const uploadFileToCloud = async (
  file: Express.Multer.File,
  dir = "/",
) => {
  const folder = "/team_019" + dir;
  try {
    const { public_id, secure_url: path } = await cloudinary.uploader.upload(
      file.path,
      {
        folder: folder,
        unique_filename: true,
      },
    );

    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
    return { path, public_id };
  } catch (error) {
    console.log(error);
    throw error;
  }
};

//* delete file form cloud
export const deleteFileFormCloud = async (public_id: string) => {
  try {
    await cloudinary.uploader.destroy(public_id);
    return true;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
