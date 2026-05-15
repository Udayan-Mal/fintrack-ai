import { Router } from "express";
import {
  loginController,
  registerController,
  refreshTokenController,
} from "../controllers/auth.controller";

const authRoutes = Router();

authRoutes.post("/register", registerController);
authRoutes.post("/login", loginController);
authRoutes.post("/refresh-token", refreshTokenController);

export default authRoutes;
