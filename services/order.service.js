import { pool } from "../config/db.js";
import MyError from "../utils/customError.js";
import productService from "./product.service.js";

const orderService = {
  createOrder: async (productId, status, quantity) => {
    const product = await productService.getProductById(productId);
    let order = await pool.query(
      "INSERT INTO orders (user_id,total_price ,status ) VALUES($1,$2,$3) RETURN *",
      [req.user.id, product.price * quantity, status ?? "pending"],
    );
    order = order.rows[0];
    const order_item = await pool.query(
      "INSERT INTO order_items(order_id ,product_id ,quantity, unit_price) VALUES($1,$2,$3,$4) RETURN *",
      [order.id, productId, quantity, product.price],
    );
    return {
      order,
      order_item,
    };
  },
  getUserOrder: async (userId) => {
    if (!Number.isInteger(userId))
      throw new MyError(400, "Id should be Integer");
    const userOrder = await pool.query(
      "SELECT * FROM orders WHERE user_id=$1",
      [userId],
    );
    return userOrder;
  },
  updateOrderStatusById: async (orderId, status) => {
    await pool.query("UPDATE orders SET status = $1 WHERE id = $2 ", [
      status,
      orderId,
    ]);
    return;
  },
};
export default orderService;
