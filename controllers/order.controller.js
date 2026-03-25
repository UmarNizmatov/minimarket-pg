import orderService from "../services/order.service";
import myResponse from "../utils/customResponse";

const createOrder = async (req, res, next) => {
  try {
    const order = await orderService.createOrder(
      req.body.productId,
      req.body.status,
      req.body.quantity,
    );
    return myResponse(res, 201, "Your order has been successfully created");
  } catch (error) {
    next(error);
  }
};
const updateOrderStatus = async (req, res, next) => {
  try {
    await orderService.updateOrderStatusById(+req.params.id, req.body.status);
  } catch (error) {
    next(error);
  }
};
const getUserOrder = async (req, res, next) => {
  try {
    const userOrder = await orderService.getUserOrder(+req.params.id);
    return myResponse(res, 200, "Users order", userOrder);
  } catch (error) {
    next(error);
  }
};
export { getUserOrder, updateOrderStatus, createOrder };
