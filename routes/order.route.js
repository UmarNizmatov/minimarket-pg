import { Router } from "express";
import { accessTokenvalidator, bodyyValidator } from "../middlewares/validator.middleware";

const orderRouter = new Router();

orderRouter.get("/:userId", accessTokenvalidator);
orderRouter.post("/", accessTokenvalidator);
orderRouter.patch("/:id/status", accessTokenvalidator,bodyyValidator);

export default orderRouter;
