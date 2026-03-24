import { Router } from "express";
import {
  createProduct,
  deleteProductById,
  getAllProducts,
  getProductById,
  updateProductById,
} from "../controllers/product.controller";
import {
  createProductSchema,
  updateProductSchema,
} from "../schemas/product.schema";
import {
  accessTokenvalidator,
  bodyyValidator,
  roleCheck,
} from "../middlewares/validator.middleware";

const productRouter = new Router();

productRouter.get("/", accessTokenvalidator, getAllProducts);
productRouter.get("/:id", accessTokenvalidator, getProductById);
productRouter.post(
  "/",
  accessTokenvalidator,
  roleCheck(["admin"]),
  bodyyValidator(createProductSchema),
  createProduct,
);
productRouter.put(
  "/:id",
  accessTokenvalidator,
  roleCheck(["admin"]),
  bodyyValidator(updateProductSchema),
  updateProductById,
);
productRouter.delete(
  "/:id",
  accessTokenvalidator,
  roleCheck(["admin"]),
  deleteProductById,
);

export default productRouter;
