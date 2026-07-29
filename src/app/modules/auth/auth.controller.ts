import { Request, Response } from "express";

import { AuthService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";




const register = async (
  req: Request,
  res: Response
) => {


  const result = await AuthService.registerUser(
    req.body
  );



  sendResponse(res,{

    success:true,

    statusCode:201,

    message:"User registered successfully",

    data:result

  });


};

const login = async (
  req: Request,
  res: Response
) => {


  const result =
    await AuthService.loginUser(
      req.body.email,
      req.body.password
    );


  sendResponse(res,{

    success:true,

    statusCode:200,

    message:"Login successful",

    data:result

  });


};

const getMe = async (
  req: Request,
  res: Response
) => {

  const result =
    await AuthService.getMe(
      req.user!.id
    );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "User profile retrieved successfully",
    data: result,
  });

};


export const AuthController = {

  register,
  login,
  getMe
};