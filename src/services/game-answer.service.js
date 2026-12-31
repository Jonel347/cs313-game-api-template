const repository = require('../repositories/game-answer.repository');
const {
  forbidden,
  notFound,
  conflict
} = require('../errors/app-error');

async function getAnswersByPlayerId(playerId, user) {
  const player = await repository.findPlayer(playerId);

  if (!player) {
    throw notFound('PLAYER_NOT_FOUND', 'Player not found.');
  }

  if (
    player.user_id !== user.user_id &&
    player.session.host_user_id !== user.user_id &&
    user.role !== 'ADMIN'
  ) {
    throw forbidden('You cannot view these answers.');
  }

  return repository.findByPlayerId(playerId);
}

async function submitAnswer(data, user) {
  const player = await repository.findPlayer(data.player_id);

  if (!player) {
    throw notFound('PLAYER_NOT_FOUND', 'Player not found.');
  }

  if (player.user_id !== user.user_id) {
    throw forbidden('You cannot submit an answer for another player.');
  }

  if (player.session.status !== 'RUNNING') {
    throw conflict('SESSION_NOT_RUNNING', 'Answers can only be submitted during a running session.');
  }

  const question = await repository.findQuestion(data.question_id);

  if (!question) {
    throw notFound('QUESTION_NOT_FOUND', 'Question not found.');
  }

  if (question.question_set_id !== player.session.question_set_id) {
    throw conflict('QUESTION_NOT_IN_SESSION', 'This question does not belong to the session.');
  }

  let isCorrect = false;

  if (data.choice_id !== undefined && data.choice_id !== null) {
    const choice = await repository.findChoice(data.choice_id);

    if (!choice) {
      throw notFound('CHOICE_NOT_FOUND', 'Choice not found.');
    }

    if (choice.question_id !== question.question_id) {
      throw conflict('CHOICE_MISMATCH', 'This choice does not belong to the question.');
    }

    isCorrect = choice.is_correct;
  }

  return repository.create({
    player_id: data.player_id,
    question_id: data.question_id,
    choice_id: data.choice_id ?? null,
    is_correct: isCorrect,
    response_time_ms: data.response_time_ms ?? null,
    stars_earned: 0
  });
}

module.exports = {
  getAnswersByPlayerId,
  submitAnswer
};
