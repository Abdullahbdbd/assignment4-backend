import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import globalErrorHandler from "./app/middleware/globalErrorHandler";
import notFound from "./app/middleware/notFound";
import { AuthRoutes } from "./app/modules/auth/auth.route";

const app = express();

app.use(cors());

app.use(express.json());

app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "GearUp API Running...",
  });
});

app.use("/api/auth",AuthRoutes);

/*
 Routes
*/

app.use(globalErrorHandler);

app.use(notFound);

export default app;