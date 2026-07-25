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



export const AuthController = {

  register,

};