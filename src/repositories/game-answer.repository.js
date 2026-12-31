const {
  GameAnswer,
  Player,
  GameSession,
  Question,
  Choice
} = require('../models');

async function findByPlayerId(playerId) {
  return GameAnswer.findAll({
    where: { player_id: playerId },
    order: [['answer_id', 'ASC']]
  });
}

async function findPlayer(playerId) {
  return Player.findByPk(playerId, {
    include: [{
      model: GameSession,
      as: 'session'
    }]
  });
}

async function findQuestion(questionId) {
  return Question.findByPk(questionId);
}

async function findChoice(choiceId) {
  return Choice.findByPk(choiceId);
}

async function create(data, transaction) {
  return GameAnswer.create(data, { transaction });
}

module.exports = {
  findByPlayerId,
  findPlayer,
  findQuestion,
  findChoice,
  create
};
