const express = require('express');
const controller = require('../controllers/question-set.controller');
const requireUser = require('../middlewares/require-user');
const validate = require('../middlewares/validate');

const {
  questionSetIdRules,
  createQuestionSetRules,
  updateQuestionSetRules
} = require('../validators/question-set.validator');

const router = express.Router();

router.use(requireUser());

router.get('/', controller.getAll);

router.post(
  '/',
  createQuestionSetRules,
  validate,
  controller.create
);

router.get(
  '/:id',
  questionSetIdRules,
  validate,
  controller.getById
);

router.patch(
  '/:id',
  questionSetIdRules,
  updateQuestionSetRules,
  validate,
  controller.update
);

router.delete(
  '/:id',
  questionSetIdRules,
  validate,
  controller.remove
);

module.exports = router;
