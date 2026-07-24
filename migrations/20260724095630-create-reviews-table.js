'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableExists = await queryInterface.tableExists('reviews');

    if (!tableExists) {
      await queryInterface.createTable('reviews', {
        id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },

        submission_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'submissions',
            key: 'id',
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE',
        },

        reviewer_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'reviewer_users',
            key: 'id',
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE',
        },

        score: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },

        decision: {
          type: Sequelize.ENUM('accepted', 'rejected'),
          allowNull: false,
        },

        feedback: {
          type: Sequelize.TEXT,
          allowNull: true,
        },

        reviewed_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        },

        createdAt: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        },

        updatedAt: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
        },
      });
    }

    const addIndexIfNotExists = async (tableName, fields, options = {}) => {
      const indexes = await queryInterface.showIndex(tableName);
      const indexName = options.name || `${tableName}_${fields.join('_')}`;
      const alreadyExists = indexes.some((index) => index.name === indexName);

      if (!alreadyExists) {
        await queryInterface.addIndex(tableName, fields, {
          ...options,
          name: indexName,
        });
      }
    };

    await addIndexIfNotExists('reviews', ['score'], { name: 'reviews_score_idx' });
    await addIndexIfNotExists('reviews', ['decision'], { name: 'reviews_decision_idx' });
    await addIndexIfNotExists('reviews', ['reviewer_id'], { name: 'reviews_reviewer_id_idx' });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('reviews');
  },
};