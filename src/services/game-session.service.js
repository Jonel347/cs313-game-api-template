const repository = require('../repositories/game-session.repository');
const questionSetRepository = require('../repositories/question-set.repository');
const {
  forbidden,
  notFound,
  conflict,
  badRequest
} = require('../errors/app-error');

async function getSessionByCode(sessionCode) {
  return repository.findByCode(sessionCode);
}

async function createSession(data, user) {
  const questionSet = await questionSetRepository.findById(
    Number(data.question_set_id)
  );

  if (!questionSet) {
    throw notFound('QUESTION_SET_NOT_FOUND', 'Question set not found.');
  }

  if (
    questionSet.owner_user_id !== user.user_id &&
    user.role !== 'ADMIN'
  ) {
    throw forbidden('You do not own this question set.');
  }

  let sessionCode;
  let attempts = 0;

  do {
    sessionCode = String(Math.floor(100000 + Math.random() * 900000));
    attempts++;
  } while (
    await repository.findByCode(sessionCode) &&
    attempts < 10
  );

  if (await repository.findByCode(sessionCode)) {
    throw conflict('CODE_GENERATION_FAILED', 'Could not generate a unique session code.');
  }

  return repository.create({
    session_code: sessionCode,
    host_user_id: user.user_id,
    question_set_id: questionSet.question_set_id,
    time_limit_seconds: Number(data.time_limit_seconds) || 0,
    status: 'LOBBY'
  });
}

async function updateSession(sessionCode, data, user) {
  const session = await repository.findByCode(sessionCode);

  if (!session) {
    throw notFound('SESSION_NOT_FOUND', 'Game session not found.');
  }

  if (
    session.host_user_id !== user.user_id &&
    user.role !== 'ADMIN'
  ) {
    throw forbidden('Only the session host or an admin can update this session.');
  }

  if (data.action === 'start') {
    if (session.status !== 'LOBBY') {
      throw conflict('SESSION_NOT_STARTABLE', 'Only a lobby session can be started.');
    }

    return repository.update(sessionCode, {
      status: 'RUNNING',
      started_at: new Date()
    });
  }

  if (data.action === 'close') {
    if (session.status === 'CLOSED') {
      throw conflict('SESSION_ALREADY_CLOSED', 'This session is already closed.');
    }

    return repository.update(sessionCode, {
      status: 'CLOSED',
      ended_at: new Date()
    });
  }

  throw badRequest(
    'INVALID_SESSION_ACTION',
    'Action must be either start or close.'
  );
}

module.exports = {
  getSessionByCode,
  createSession,
  updateSession
};
