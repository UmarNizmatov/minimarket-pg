import { Router } from "express";
import { userLoginSchema, userRegisterSchema } from "../schemas/user.schema.js";
import { login, register } from "../controllers/user.controller.js";
import { bodyValidator } from "../../barbershop/middlewares/validator.middleware.js";

const userRouter = new Router();

userRouter.post("/register", bodyValidator(userRegisterSchema), register);
userRouter.post("/login", bodyValidator(userLoginSchema), login);

export default userRouter;
