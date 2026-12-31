const service = require('../services/game-session.service');

async function getByCode(req, res, next) {
  try {
    const session = await service.getSessionByCode(req.params.code);

    if (!session) {
      return res.status(404).json({
        error: 'Game session not found'
      });
    }

    res.status(200).json(session);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const session = await service.createSession(req.body, req.user);

    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const session = await service.updateSession(
      req.params.code,
      req.body,
      req.user
    );

    res.status(200).json(session);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getByCode,
  create,
  update
};
