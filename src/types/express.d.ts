import { IJwtPayload } from "../utils/jwt.util.ts";

declare global {
  namespace Express {
    interface Request {
      user: IJwtPayload;
    }
  }
}

export {};
