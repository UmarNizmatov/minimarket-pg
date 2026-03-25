import Joi from "joi";

const createOrderSchema = Joi.object({
  status: Joi.string().valid("pending", "delivered", "shipped").optional(),
  quantity: Joi.number().min(1).required(),
});
const updateOrderStatusSchema = Joi.object({
  status: Joi.string().valid("pending", "delivered", "shipped").required(),
});

export { createOrderSchema, updateOrderStatusSchema };
