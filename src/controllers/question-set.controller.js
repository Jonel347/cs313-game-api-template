const service = require('../services/question-set.service');

async function getAll(req, res, next) {
  try {
    const questionSets = await service.getAllQuestionSets();
    res.status(200).json(questionSets);
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const questionSet = await service.getQuestionSetById(
      Number(req.params.id)
    );

    if (!questionSet) {
      return res.status(404).json({ error: 'Question set not found' });
    }

    res.status(200).json(questionSet);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const questionSet = await service.createQuestionSet(req.body, req.user);
    res.status(201).json(questionSet);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const questionSet = await service.updateQuestionSet(
      Number(req.params.id),
      req.body,
      req.user
    );

    res.status(200).json(questionSet);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await service.deleteQuestionSet(Number(req.params.id), req.user);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
