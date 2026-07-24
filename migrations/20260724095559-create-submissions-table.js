'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('submissions', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      candidate_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'candidates',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      assessment_brief_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'assessment_briefs',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      work_link: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },

      file_reference: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      time_taken: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      challenges: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      status: {
        type: Sequelize.ENUM(
          'submitted',
          'under_review',
          'accepted',
          'rejected'
        ),
        allowNull: false,
        defaultValue: 'submitted',
      },

      submitted_at: {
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

    // Candidate can submit only once per assessment
    await queryInterface.addConstraint('submissions', {
      fields: ['candidate_id', 'assessment_brief_id'],
      type: 'unique',
      name: 'unique_candidate_assessment_submission',
    });

    // Indexes
    await queryInterface.addIndex('submissions', ['status']);
    await queryInterface.addIndex('submissions', ['submitted_at']);
    await queryInterface.addIndex('submissions', ['candidate_id']);
    await queryInterface.addIndex('submissions', ['assessment_brief_id']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('submissions');
  },
};