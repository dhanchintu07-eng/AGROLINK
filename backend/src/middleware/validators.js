import Joi from 'joi';

// Validation schemas
export const registerSchema = Joi.object({
  name: Joi.string().min(3).max(30).required().messages({
    'string.empty': 'Name is required',
    'string.min': 'Name must be at least 3 characters',
  }),
  email: Joi.string().email().optional().allow(''),
  password: Joi.string()
    .min(6)
    .optional()
    .regex(/[A-Z]/)
    .regex(/[0-9]/)
    .messages({
      'string.pattern.base': 'Password must contain uppercase letters and numbers',
    }),
  phone: Joi.string().required().messages({
    'string.empty': 'Phone number is required',
  }),
  role: Joi.string().valid('farmer', 'buyer').required(),
  location: Joi.string().required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().optional().allow(''),
  phone: Joi.string().optional(),
  password: Joi.string().required(),
}).or('email', 'phone');

export const postSchema = Joi.object({
  cropName: Joi.string().required(),
  cropType: Joi.string()
    .valid('rice', 'wheat', 'corn', 'vegetables', 'fruits', 'pulses', 'spices', 'other')
    .required(),
  description: Joi.string().max(1000).required(),
  pricePerKg: Joi.number().positive().required(),
  growthStage: Joi.string().valid('growing', 'ready', 'harvested'),
  location: Joi.string().required(),
});

// Validation middleware
export const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const messages = error.details.map((detail) => detail.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages,
      });
    }

    req.validated = value;
    next();
  };
};
