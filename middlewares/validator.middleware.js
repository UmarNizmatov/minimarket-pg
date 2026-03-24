import jwt from "jsonwebtoken";
import MyError from "../utils/customError";
import { pool } from "../config/db";

const bodyyValidator = (schema) => {
  return (req, res, next) => {
    try {
      const { error } = schema.validate(req.body);
      if (error) throw new MyError(400, error.message);
    } catch (error) {
      next(error);
    }
  };
};

const refreshTokenvalidator = async (req, res, next) => {
  try {
    const refreshToken = res.cookies.refreshToken;
    if (!refreshToken) throw new MyError(400, "Refersh token is required");

    const { id } = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_TOKEN_SECRET,
    );

    const userInDb = await pool.query("SELECT * FROM users WHERE id = $1;", [
      id,
    ]);
    if (!userInDb) throw new MyError(401, "Token revoked");

    req.user = userInDb;
    next();
  } catch (error) {
    next(error);
  }
};
const accessTokenvalidator = async (req, res, next) => {
  try {
    const authHeaders = req.headers.authorization;
    if (!authHeaders) throw new MyError(400, "Access token is required");

    if (!authHeaders.startsWith("Bearer "))
      throw new MyError(400, "Invalid token format");

    const accessToken = authHeaders.split(" ")[1];
    if (!accessToken) throw new MyError(401, "Access token is malformed");

    const { id } = jwt.verify(
      refreshToken,
      process.env.JWT_ACCESS_TOKEN_SECRET,
    );

    const userInDb = await pool.query("SELECT * FROM users WHERE id = $1;", [
      id,
    ]);
    if (!userInDb) throw new MyError(401, "Token revoked");
    req.user = userInDb;
    next();
  } catch (error) {
    next(error);
  }
};
const roleCheck = (roles) => {
  return (req, res, next) => {
    try {
      if (!roles.includes(req.user.role)) throw new MyError(403, "Not allowed");
    } catch (error) {
      next(error);
    }
  };
};
export {
  bodyyValidator,
  accessTokenvalidator,
  refreshTokenvalidator,
  roleCheck,
};
