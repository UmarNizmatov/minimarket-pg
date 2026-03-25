import productService from "../services/product.service";
import myResponse from "../utils/customResponse";

const getAllProducts = async (req, res, next) => {
  try {
    const all_products = await productService.getAllProducts(req.query);
    return myResponse(res, 200, "All products", all_products);
  } catch (error) {
    next(error);
  }
};
const getProductById = async (req, res, next) => {
  try {
    const product = await productService.getProductById(+req.params.id);
    return myResponse(res, 200, "Product by id", product);
  } catch (error) {
    next(error);
  }
};
const createProduct = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.body);
    return myResponse(res, 201, "Product successfully created", product);
  } catch (error) {
    next(error);
  }
};
const updateProductById = async (req, res, next) => {
  try {
    const updated_product = await productService.updateProductById(
      +req.params.id,
      req.body,
    );
    return myResponse(res, 200, "Product updated", updated_product);
  } catch (error) {
    next(error);
  }
};
const deleteProductById = async (req, res, next) => {
  try {
    await productService.deleteProductById(req.params.id);
    return myResponse(res, 200, "Product deleted");
  } catch (error) {
    next(error);
  }
};

export {
  getAllProducts,
  getProductById,
  deleteProductById,
  updateProductById,
  createProduct,
};
