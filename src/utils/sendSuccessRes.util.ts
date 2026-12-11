import { Response } from "express";

interface IResData<T> {
  message: string;
  statusCode: number;
  data: T;
}

export const sendSuccessResponse = <T>(res: Response, resData: IResData<T>) => {
  res.status(resData.statusCode).json({
    message: resData.message,
    status: "SUCCESS",
    data: resData.data,
    success: true,
  });
};
