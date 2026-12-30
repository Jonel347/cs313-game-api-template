'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('users', [
      {
        school_id: '2099-0001',
        full_name: 'Library Master',
        email: 'master@librarymayhem.demo',
        username: 'library_master',
        password_hash: 'demo_hash_001',
        role: 'HOST',
      },
      {
        school_id: '2099-0002',
        full_name: 'Bookworm One',
        email: 'bookworm01@librarymayhem.demo',
        username: 'bookworm01',
        password_hash: 'demo_hash_002',
        role: 'PLAYER',
      },
      {
        school_id: '2099-0003',
        full_name: 'Page Turner',
        email: 'page.turner@librarymayhem.demo',
        username: 'page_turner',
        password_hash: 'demo_hash_003',
        role: 'PLAYER',
      },
      {
        school_id: '2099-0004',
        full_name: 'Quiet Reader',
        email: 'quiet.reader@librarymayhem.demo',
        username: 'quiet_reader',
        password_hash: 'demo_hash_004',
        role: 'PLAYER',
      },
      {
        school_id: '2099-0005',
        full_name: 'Study Buddy',
        email: 'study.buddy@librarymayhem.demo',
        username: 'study_buddy',
        password_hash: 'demo_hash_005',
        role: 'PLAYER',
      },
      {
        school_id: '2099-0006',
        full_name: 'Chapter Chaser',
        email: 'chapter.chaser@librarymayhem.demo',
        username: 'chapter_chaser',
        password_hash: 'demo_hash_006',
        role: 'PLAYER',
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', {
      school_id: {
        [queryInterface.sequelize.Sequelize.Op.like]: '2099-%',
      },
    });
  },
};