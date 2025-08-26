const { body, query, param, validationResult } = require('express-validator');

const validateUserCreate = () => [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('email')
    .isEmail()
    .withMessage('Invalid email address')
];

const validateLogin = () => [
  body('email')
    .isEmail()
    .withMessage('Invalid email address'),
  body('password')
    .notEmpty()
    .withMessage('Password cannot be empty')
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const extractedErrors = errors.array().map(err => ({ [err.param]: err.msg }));
    return res.status(400).json({
      status: 'fail',
      errors: extractedErrors
    });
  }
  next();
};

module.exports = { validateUserCreate, validateLogin, handleValidationErrors };
