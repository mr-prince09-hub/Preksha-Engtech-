import { body, validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  return next();
};

export const contactValidation = [
  body('name').trim().notEmpty().withMessage('Name is required.').isLength({ max: 120 }),
  body('email').trim().isEmail().withMessage('Valid email address is required.').normalizeEmail().isLength({ max: 160 }),
  body('phone').optional({ values: 'falsy' }).trim().isLength({ max: 30 }).withMessage('Phone number is too long.'),
  body('subject').trim().notEmpty().withMessage('Subject is required.').isLength({ max: 200 }),
  body('message').trim().notEmpty().withMessage('Message is required.').isLength({ max: 5000 }),
  handleValidationErrors,
];

export const quoteValidation = [
  body('name').trim().notEmpty().withMessage('Contact name is required.').isLength({ max: 120 }),
  body('company').optional({ values: 'falsy' }).trim().isLength({ max: 160 }),
  body('email').trim().isEmail().withMessage('Valid email address is required.').normalizeEmail().isLength({ max: 160 }),
  body('phone').trim().notEmpty().withMessage('Mobile/phone number is required.').isLength({ max: 30 }),
  body('service').trim().notEmpty().withMessage('Service selection is required.').isLength({ max: 80 }),
  body('componentName').optional({ values: 'falsy' }).trim().isLength({ max: 160 }),
  body('quantity').optional({ values: 'falsy' }).trim().isLength({ max: 80 }),
  body('material').optional({ values: 'falsy' }).trim().isLength({ max: 120 }),
  body('message').optional({ values: 'falsy' }).trim().isLength({ max: 5000 }),
  body('preferredContact')
    .optional({ values: 'falsy' })
    .isIn(['email', 'phone', 'whatsapp'])
    .withMessage('Invalid preferred contact method.'),
  handleValidationErrors,
];

export const productValidation = [
  body('title').trim().notEmpty().withMessage('Product title is required.').isLength({ max: 160 }),
  body('category').trim().notEmpty().withMessage('Category is required.').isLength({ max: 100 }),
  body('description').trim().notEmpty().withMessage('Description is required.').isLength({ max: 2000 }),
  body('image').optional({ values: 'falsy' }).trim().isLength({ max: 500 }),
  handleValidationErrors,
];

export const productUpdateValidation = [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty.').isLength({ max: 160 }),
  body('category').optional().trim().notEmpty().withMessage('Category cannot be empty.').isLength({ max: 100 }),
  body('description').optional().trim().notEmpty().withMessage('Description cannot be empty.').isLength({ max: 2000 }),
  body('image').optional().trim().isLength({ max: 500 }),
  handleValidationErrors,
];

export const blogValidation = [
  body('title').trim().notEmpty().withMessage('Title is required.').isLength({ max: 200 }),
  body('slug').optional({ values: 'falsy' }).trim().isLength({ max: 220 }),
  body('category').trim().notEmpty().withMessage('Category is required.').isLength({ max: 80 }),
  body('excerpt').trim().notEmpty().withMessage('Excerpt is required.').isLength({ max: 500 }),
  body('content').trim().notEmpty().withMessage('Content is required.').isLength({ max: 50000 }),
  body('image').optional({ values: 'falsy' }).trim().isLength({ max: 500 }),
  body('date').optional({ values: 'falsy' }).trim().isLength({ max: 30 }),
  handleValidationErrors,
];

export const blogUpdateValidation = [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty.').isLength({ max: 200 }),
  body('slug').optional().trim().notEmpty().withMessage('Slug cannot be empty.').isLength({ max: 220 }),
  body('category').optional().trim().notEmpty().withMessage('Category cannot be empty.').isLength({ max: 80 }),
  body('excerpt').optional().trim().notEmpty().withMessage('Excerpt cannot be empty.').isLength({ max: 500 }),
  body('content').optional().trim().notEmpty().withMessage('Content cannot be empty.').isLength({ max: 50000 }),
  body('image').optional().trim().isLength({ max: 500 }),
  body('date').optional().trim().isLength({ max: 30 }),
  handleValidationErrors,
];

export const subscriberValidation = [
  body('email').trim().isEmail().withMessage('Please enter a valid email address.').normalizeEmail().isLength({ max: 160 }),
  handleValidationErrors,
];

export const loginValidation = [
  body('email').trim().isEmail().withMessage('Valid email is required.'),
  body('password').notEmpty().withMessage('Password is required.'),
  handleValidationErrors,
];
