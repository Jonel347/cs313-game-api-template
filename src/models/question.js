'use strict';

module.exports = (sequelize, DataTypes) => {
  const Question = sequelize.define(
    'Question',
    {
      question_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },

      question_set_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      prompt: {
        type: DataTypes.TEXT,
        allowNull: false
      },

      correct_answer: {
        type: DataTypes.TEXT,
        allowNull: false
      },

      points: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
      }
    },
    {
      tableName: 'questions',
      timestamps: false
    }
  );

  return Question;
};
