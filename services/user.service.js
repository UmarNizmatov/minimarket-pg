import { pool } from "../config/db";
import MyError from "../utils/customError.js";
import { hashPassword, passwordCompare } from "../utils/hash.js";

const authService = {
  register: async (data) => {
    data.password = await hashPassword(data.password);
    const user = await pool.query(
      "INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,$4) RETURNING *;;",
      [data.name, data.email, data.password, data.role],
    );
    return user;
  },

  login: async (data) => {
    let user = await pool.query(
      "SELECT * FROM users WHERE email=$1;"[data.email],
    );

    if (!user.rowCount) throw new MyError(404, "User not found");

    user = user.rows[0];
    const isMatch = await passwordCompare(user.password, data.password);
    if (!isMatch) throw new MyError(400, "Email or password is wrong");

    return user;
  },
};

export default authService;
