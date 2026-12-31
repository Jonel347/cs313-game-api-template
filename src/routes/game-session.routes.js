const express = require('express');
const controller = require('../controllers/game-session.controller');
const playerController = require('../controllers/player.controller');
const requireUser = require('../middlewares/require-user');
const validate = require('../middlewares/validate');

const {
  sessionCodeRules,
  createSessionRules,
  updateSessionRules
} = require('../validators/game-session.validator');

const { joinSessionRules } = require('../validators/player.validator');

const router = express.Router();

router.use(requireUser());

// Create a session: HOST or ADMIN only.
router.post(
  '/',
  requireUser('HOST', 'ADMIN'),
  createSessionRules,
  validate,
  controller.create
);

// Get session information.
router.get(
  '/:code',
  sessionCodeRules,
  validate,
  controller.getByCode
);

// Start or close a session.
router.patch(
  '/:code',
  sessionCodeRules,
  updateSessionRules,
  validate,
  controller.update
);

// Join or rejoin a session.
router.post(
  '/:code/players',
  sessionCodeRules,
  joinSessionRules,
  validate,
  playerController.joinSession
);

// Get the players in a session.
router.get(
  '/:code/players',
  sessionCodeRules,
  validate,
  playerController.getPlayers
);

module.exports = router;
