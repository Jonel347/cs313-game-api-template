const service = require('../services/game-answer.service');

async function getAnswers(req, res, next) {
  try {
    const answers = await service.getAnswersByPlayerId(
      Number(req.params.playerId),
      req.user
    );

    res.status(200).json(answers);
  } catch (error) {
    next(error);
  }
}

async function submitAnswer(req, res, next) {
  try {
    const {
      player_id,
      question_id,
      choice_id,
      response_time_ms
    } = req.body;

    const answer = await service.submitAnswer({
      player_id: Number(player_id),
      question_id: Number(question_id),
      choice_id: choice_id == null ? null : Number(choice_id),
      response_time_ms: response_time_ms == null
        ? null
        : Number(response_time_ms)
    }, req.user);

    res.status(201).json(answer);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAnswers,
  submitAnswer
};
