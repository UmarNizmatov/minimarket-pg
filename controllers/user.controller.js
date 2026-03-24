import authService from "../services/user.service.js";
import myResponse from "../utils/customResponse.js";
import { generateAccessToken, generateRefreshToken } from "../utils/token";

const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    return myResponse(res, 201, "User created", user);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const user = await authService.login(req.body);
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: (process.env.NODE_ENV === "production"),
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return myResponse(res, 201, "You have logged in succesfully", accessToken);
  } catch (error) {
    next(error);
  }
};

export { register, login };
