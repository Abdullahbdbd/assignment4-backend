import { Router } from "express";

import { AuthController } from "./auth.controller";


import { registerValidationSchema } from "./auth.validation";
import validateRequest from "../../middleware/validateRequest";



const router = Router();



router.post(

  "/register",

  validateRequest(registerValidationSchema),

  AuthController.register

);



export const AuthRoutes = router;