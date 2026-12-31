'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkUpdate(
      'game_sessions',
      { status: 'LOBBY' },
      { status: 'WAITING' }
    );

    await queryInterface.changeColumn('game_sessions', 'status', {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: 'LOBBY'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkUpdate(
      'game_sessions',
      { status: 'WAITING' },
      { status: 'LOBBY' }
    );

    await queryInterface.changeColumn('game_sessions', 'status', {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: 'WAITING'
    });
  }
};
