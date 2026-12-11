import express from "express";
import {
  changePassword,
  login,
  register,
} from "../controllers/auth.controller.js";
import multerUpload from "../middlewares/multer.middleware.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import { Role } from "../types/enum.types.js";

//* multer upload
const upload = multerUpload();

//* express router
const router = express.Router();

//*2. login
router.post("/login", login);

//*1. register
router.post("/register", upload.single("profile_image"), register);

//*4. get profile

//*3. change password
router.put(
  "/change-password",
  authenticate([Role.ADMIN, Role.USER]),
  changePassword,
);

export default router;
