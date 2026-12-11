import express from "express";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";
import CustomError from "./utils/customError.util.js";

//* importing routes
import authRoutes from "./routes/auth.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import brandRoutes from "./routes/brand.routes.js";

//? npm i --save-dev @types/package_name
//? npm i -D @types/<package_name>

//* express app instance
const app = express();

//* using middlewares
app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));

//* ping route
app.get("/", (_, res) => {
  res.status(200).json({
    message: "server is up & running!!",
    status: "SUCCESS",
    success: true,
    data: null,
  });
});

//* using routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/brands", brandRoutes);

//* fallback route handing
app.use((req, _, next) => {
  const error = new CustomError(`Can not ${req.method} on ${req.path}`, 404);
  next(error);
});

//* error handler
app.use(errorHandler);

export default app;
