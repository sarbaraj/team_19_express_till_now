import multer, { FileFilterCallback } from "multer";
import fs from "fs";
import path from "path";
import { Request } from "express";
import CustomError from "../utils/customError.util.js";

const multerUpload = () => {
  const upload_dir = "uploads/";
  //* 5MB in bytes
  const max_file_size = 5 * 1024 * 1024;
  const allowed_exts = [
    ".png",
    ".jpg",
    ".jpeg",
    ".svg",
    ".webp",
    ".gif",
    ".pdf",
  ];
  const allowed_mime_type = [
    "image/png",
    "image/jpg",
    "image/jpeg",
    "image/svg+xml",
    "image/webp",
    "image/gif",
  ];

  if (!fs.existsSync(upload_dir)) {
    fs.mkdirSync(upload_dir, { recursive: true });
  }
  //* multer disk storage
  const storage = multer.diskStorage({
    destination: (_, __, cb) => {
      cb(null, upload_dir);
    },
    filename: (_, file, cb) => {
      const file_name = Date.now() + "-" + file.originalname;
      cb(null, file_name);
    },
  });

  //* file filter
  const fileFilter = (
    _: Request,
    file: Express.Multer.File,
    cb: FileFilterCallback,
  ) => {
    console.log(file);
    //* filter file extension
    const file_ext = path.extname(file.originalname);
    if (!allowed_exts.includes(file_ext)) {
      cb(
        new CustomError(
          `Invalid file type.Only ${allowed_exts.join(",")} are allowed.`,
          400,
        ),
      );
      return;
    }
    //* filter file mime type

    if (!allowed_mime_type.includes(file.mimetype)) {
      cb(
        new CustomError(
          `Invalid file type.Only ${allowed_mime_type.join(",")} are allowed.`,
          400,
        ),
      );
      return;
    }

    cb(null, true);
  };

  //* multer upload instance
  const upload = multer({
    storage,
    fileFilter: fileFilter,
    limits: { fileSize: max_file_size },
  });
  return upload;
};

export default multerUpload;
