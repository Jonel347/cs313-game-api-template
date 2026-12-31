const service = require('../services/player.service');

async function getPlayers(req, res, next) {
  try {
    const session = await service.getSessionByCode(req.params.code);

    if (!session) {
      return res.status(404).json({
        error: 'Game session not found'
      });
    }

    const players = await service.getPlayers(session.session_id);

    res.status(200).json(players);
  } catch (error) {
    next(error);
  }
}

async function joinSession(req, res, next) {
  try {
    const session = await service.getSessionByCode(req.params.code);

    if (!session) {
      return res.status(404).json({
        error: 'Game session not found'
      });
    }

    const result = await service.joinSession(
      session,
      req.user.user_id,
      req.body.nickname
    );

    res.status(result.status).json(result.player);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getPlayers,
  joinSession
};
