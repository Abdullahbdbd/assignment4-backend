import { Router } from "express";

import { AuthController } from "./auth.controller";


import { loginValidationSchema, registerValidationSchema } from "./auth.validation";
import validateRequest from "../../middleware/validateRequest";



const router = Router();



router.post(

  "/register",

  validateRequest(registerValidationSchema),

  AuthController.register

);

router.post(

  "/login",

  validateRequest(loginValidationSchema),

  AuthController.login

);



export const AuthRoutes = router;