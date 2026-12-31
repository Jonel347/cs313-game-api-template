// The single place that maps URLs to route files.
const { Router } = require('express');
const currentUser = require('../middlewares/current-user');

const router = Router();

// Hub Contract endpoints: open to everyone.
router.use('/health', require('./health.routes'));
router.use('/game-info', require('./game-info.routes'));
router.use('/results', require('./results.routes'));

// From here on, req.user identifies the caller.
router.use(currentUser);

// Existing project modules.
router.use('/question-sets', require('./question-set.routes'));
router.use('/sessions', require('./game-session.routes'));
router.use('/answers', require('./game-answer.routes'));

module.exports = router;