import Joi from "joi";

const userRegisterSchema = Joi.object({
  name: Joi.string().max(100).min(2).required(),
  email: Joi.string().email().max(150).required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid("user", "admin").optional(),
});
const userLoginSchema = Joi.object({
  email: Joi.string().email().max(150).required(),
  password: Joi.string().min(8).required(),
});

export { userRegisterSchema, userLoginSchema };
