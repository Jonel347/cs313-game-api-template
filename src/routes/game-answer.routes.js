const express = require('express');
const controller = require('../controllers/game-answer.controller');
const requireUser = require('../middlewares/require-user');
const validate = require('../middlewares/validate');

const {
  submitAnswerRules,
  playerIdRules
} = require('../validators/game-answer.validator');

const router = express.Router();

router.use(requireUser());

router.post('/', submitAnswerRules, validate, controller.submitAnswer);

router.get('/player/:playerId', playerIdRules, validate, controller.getAnswers);

module.exports = router;
