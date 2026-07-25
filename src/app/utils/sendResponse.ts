import { Response } from "express";

type TResponse<T> = {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
};

const sendResponse = <T>(
  res: Response,
  payload: TResponse<T>
) => {
  const { success, statusCode, message, data } = payload;

  res.status(statusCode).json({
    success,
    message,
    data,
  });
};

export default sendResponse;