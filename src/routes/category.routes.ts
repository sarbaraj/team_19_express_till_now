import express from "express";
import {
  create,
  getAll,
  getById,
  remove,
  update,
} from "../controllers/category.controller.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import { Role } from "../types/enum.types.js";
import multerUpload from "../middlewares/multer.middleware.js";

const router = express.Router();
const upload = multerUpload();

//* getAll
router.get("/", getAll);

//* getById
router.get("/:id", getById);

//* create
router.post("/", authenticate([Role.ADMIN]), upload.single("image"), create);

//* update
router.put("/:id", authenticate([Role.ADMIN]), upload.single("image"), update);

//* delete
router.delete("/:id", authenticate([Role.ADMIN]), remove);

export default router;
