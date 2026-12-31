const repository = require('../repositories/question-set.repository');
const { forbidden, notFound } = require('../errors/app-error');

async function getAllQuestionSets() {
  return repository.findAll();
}

async function getQuestionSetById(questionSetId) {
  return repository.findById(questionSetId);
}

async function createQuestionSet(data, user) {
  return repository.create({
    title: data.title,
    description: data.description,
    owner_user_id: user.user_id
  });
}

async function updateQuestionSet(questionSetId, data, user) {
  const questionSet = await repository.findById(questionSetId);

  if (!questionSet) {
    throw notFound('QUESTION_SET_NOT_FOUND', 'Question set not found.');
  }

  if (
    questionSet.owner_user_id !== user.user_id &&
    user.role !== 'ADMIN'
  ) {
    throw forbidden('You do not own this question set.');
  }

  return repository.update(questionSetId, {
    title: data.title,
    description: data.description
  });
}

async function deleteQuestionSet(questionSetId, user) {
  const questionSet = await repository.findById(questionSetId);

  if (!questionSet) {
    throw notFound('QUESTION_SET_NOT_FOUND', 'Question set not found.');
  }

  if (
    questionSet.owner_user_id !== user.user_id &&
    user.role !== 'ADMIN'
  ) {
    throw forbidden('You do not own this question set.');
  }

  return repository.remove(questionSetId);
}

module.exports = {
  getAllQuestionSets,
  getQuestionSetById,
  createQuestionSet,
  updateQuestionSet,
  deleteQuestionSet
};
