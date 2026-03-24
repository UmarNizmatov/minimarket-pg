import myResponse from "../utils/customResponse";

const errorHandler = async (err, req, res, next) => {
  if (!Number.isInteger(err.status)) err.status = 500;
  if (process.env.NODE_ENV === "production") err.stack = null;
  myResponse(res, err.status, err.message, err.stack, false);
};

export default errorHandler;
