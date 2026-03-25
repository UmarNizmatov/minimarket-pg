import { Router } from "express";
import {
  accessTokenvalidator,
  bodyyValidator,
} from "../middlewares/validator.js";
import {
  createOrder,
  getUserOrder,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import {
  createOrderSchema,
  updateOrderStatusSchema,
} from "../schemas/order.schema.js";

const orderRouter = new Router();

orderRouter.get("/:userId", accessTokenvalidator, getUserOrder);
orderRouter.post(
  "/",
  accessTokenvalidator,
  bodyyValidator(createOrderSchema),
  createOrder,
);
orderRouter.patch(
  "/:id/status",
  accessTokenvalidator,
  bodyyValidator(updateOrderStatusSchema),
  updateOrderStatus,
);

export default orderRouter;
