const { body, param } = require('express-validator');

const sessionCodeRules = [
  param('code')
    .isString()
    .matches(/^\d{6}$/)
    .withMessage('Session code must contain exactly 6 digits.')
];

const createSessionRules = [
  body('question_set_id')
    .isInt({ min: 1 })
    .withMessage('Question set ID must be a positive integer.'),

  body('time_limit_seconds')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Time limit must be a non-negative integer.')
];

const updateSessionRules = [
  body('action')
    .isIn(['start', 'close'])
    .withMessage('Action must be either start or close.')
];

module.exports = {
  sessionCodeRules,
  createSessionRules,
  updateSessionRules
};
