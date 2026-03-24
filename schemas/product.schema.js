// title VARCHAR(150) NOT NULL CHECK (char_length(title) >= 2),
// description TEXT,
// price NUMERIC NOT NULL CHECK (price > 0),
// category VARCHAR(100) NOT NULL,
// stock INTEGER NOT NULL CHECK (stock >= 0),
// created_at TIMESTAMPTZ DEFAULT NOW()
import Joi from "joi";

const createProductSchema = Joi.object({
  title: Joi.string().max(150).min(2).required(),
  description: Joi.string().required(),
  price: Joi.number().min(1).required(),
  category: Joi.string().max(100).required(),
  stock: Joi.number().min(0).required(),
});
const updateProductSchema = Joi.object({
  title: Joi.string().max(150).min(2),
  description: Joi.string(),
  price: Joi.number().min(1),
  category: Joi.string().max(100),
  stock: Joi.number().min(0),
});
export { createProductSchema, updateProductSchema };
