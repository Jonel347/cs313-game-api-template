const { body, param } = require('express-validator');

const submitAnswerRules = [
  body('player_id')
    .isInt({ min: 1 })
    .withMessage('Player ID must be a positive integer.'),

  body('question_id')
    .isInt({ min: 1 })
    .withMessage('Question ID must be a positive integer.'),

  body('choice_id')
    .optional({ nullable: true })
    .isInt({ min: 1 })
    .withMessage('Choice ID must be a positive integer.'),

  body('response_time_ms')
    .optional({ nullable: true })
    .isInt({ min: 0 })
    .withMessage('Response time must be a non-negative integer.')
];

const playerIdRules = [
  param('playerId')
    .isInt({ min: 1 })
    .withMessage('Player ID must be a positive integer.')
];

module.exports = {
  submitAnswerRules,
  playerIdRules
};
