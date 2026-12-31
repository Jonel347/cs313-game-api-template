const { body } = require('express-validator');

const joinSessionRules = [
  body('nickname')
    .isString()
    .withMessage('Nickname must be text.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Nickname is required.')
    .bail()
    .isLength({ max: 50 })
    .withMessage('Nickname must not exceed 50 characters.')
];

module.exports = {
  joinSessionRules
};
