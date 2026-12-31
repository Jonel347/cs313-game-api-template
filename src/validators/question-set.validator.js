const { body, param } = require('express-validator');

const questionSetIdRules = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Question set ID must be a positive integer.')
];

const createQuestionSetRules = [
  body('title')
    .isString()
    .withMessage('Title must be text.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title is required.')
    .bail()
    .isLength({ max: 100 })
    .withMessage('Title must not exceed 100 characters.'),

  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('Description must be text.')
];

const updateQuestionSetRules = [
  body('title')
    .optional()
    .isString()
    .withMessage('Title must be text.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title must not be empty.')
    .bail()
    .isLength({ max: 100 })
    .withMessage('Title must not exceed 100 characters.'),

  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('Description must be text.')
];

module.exports = {
  questionSetIdRules,
  createQuestionSetRules,
  updateQuestionSetRules
};
