import { pool } from "../config/db.js";
import MyError from "../utils/customError.js";

const productService = {
  getProductById: async (id) => {
    if (!Number.isInteger(id)) throw new MyError(400, "Id should be Integer");
    const product = await pool.query("SELECT * FROM products WHERE id=$1", [
      id,
    ]);
    if (!product.length) throw new MyError(404, "Product Not found");
    return product.rows[0];
  },
  getAllProducts: async (query) => {
    let limit = parseInt(query.limit);
    let page = parseInt(query.page);

    if (!Number.isInteger(limit) || limit <= 0) limit = 10;
    if (!Number.isInteger(page) || page <= 0) page = 1;

    const offset = (page - 1) * limit;

    let values = [];
    let conditions = [];

    if (query.title) {
      values.push(`%${query.title}%`);
      conditions.push(`title ILIKE $${values.length}`);
    }
    if (query.description) {
      values.push(`%${query.description}%`);
      conditions.push(`description  ILIKE $${values.length}`);
    }
    if (query.price) {
      values.push(`${query.price}`);
      conditions.push(`price = $${values.length}`);
    }
    if (query.category) {
      values.push(`%${query.category}%`);
      conditions.push(`category  ILIKE $${values.length}`);
    }
    if (query.stock) {
      values.push(`${query.stock}`);
      conditions.push(`stock = $${values.length}`);
    }
    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const result = await pool.query(
      `SELECT * FROM products
     ${whereClause}
     ORDER BY id DESC
     LIMIT $${values.length + 1}
     OFFSET $${values.length + 2};`,
      [...values, limit, offset],
    );

    return result.rows;
  },
  deleteProductById: async (id) => {
    id = parseInt(id);
    if (!Number.isInteger(id)) throw new MyError(400, "Id should be Integer");
    await pool.query("DELETE FROM products where id=$1;", [id]);
    return;
  },
  createProduct: async (data) => {
    const product = await pool.query(
      "INSERT INTO products (title ,description ,price ,category, stock) VALUES($1,$2,$3,$4,$5) RETURNING *;",
      [data.title, data.description, data.price, data.category, data.stock],
    );
    return product;
  },
  updateProductById: async (id, data) => {
    id = parseInt(id);
    if (!Number.isInteger(id)) throw new MyError(400, "Id should be Integer");
    let values = [];
    let fields = [];

    if (data.title !== undefined) {
      values.push(data.title);
      fields.push(`title = $${values.length}`);
    }

    if (data.description !== undefined) {
      values.push(data.description);
      fields.push(`description = $${values.length}`);
    }

    if (data.price !== undefined) {
      values.push(data.price);
      fields.push(`price = $${values.length}`);
    }

    if (data.category !== undefined) {
      values.push(data.category);
      fields.push(`category = $${values.length}`);
    }

    if (data.stock !== undefined) {
      values.push(data.stock);
      fields.push(`stock = $${values.length}`);
    }

    if (fields.length === 0) {
      throw new MyError(400, "No fields to update");
    }

    const result = await pool.query(
      `UPDATE products
     SET ${fields.join(", ")}
     WHERE id = $${values.length + 1}
     RETURNING *;`,
      [...values, id],
    );

    if (result.rows.length === 0) throw new MyError(404, "Product not found");

    return result.rows[0];
  },
};

export default productService;
