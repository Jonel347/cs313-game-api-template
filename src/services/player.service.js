const repository = require('../repositories/player.repository');
const { GameSession } = require('../models');
const gameInfo = require('../config/game-info');
const { notFound, conflict } = require('../errors/app-error');

async function getPlayers(sessionId) {
  return repository.findBySessionId(sessionId);
}

async function getSessionByCode(sessionCode) {
  return GameSession.findOne({
    where: { session_code: sessionCode }
  });
}

async function joinSession(session, userId, nickname) {
  // Rejoining must be checked first.
  const existingPlayer = await repository.findBySessionAndUser(
    session.session_id,
    userId
  );

  if (existingPlayer) {
    return {
      status: 200,
      player: existingPlayer
    };
  }

  // A user can only be in one running game at a time.
  const runningPlayer = await repository.findInRunningSession(userId);

  if (runningPlayer) {
    throw conflict(
      'ALREADY_IN_GAME',
      'You are already in another running game.'
    );
  }

  if (session.status === 'CLOSED') {
    throw conflict('SESSION_ENDED', 'This game session has ended.');
  }

  if (session.status !== 'LOBBY') {
    throw conflict(
      'SESSION_NOT_JOINABLE',
      'This session is not accepting new players.'
    );
  }

  const playerCount = await repository.countBySession(
    session.session_id
  );

  if (playerCount >= gameInfo.max_players) {
    throw conflict('SESSION_FULL', 'This session is full.');
  }

  const player = await repository.create({
    session_id: session.session_id,
    user_id: userId,
    nickname
  });

  return {
    status: 201,
    player
  };
}

module.exports = {
  getPlayers,
  getSessionByCode,
  joinSession
};
