'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('audit_logs', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      action: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      entity_type: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      entity_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      performed_by: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      details: {
        type: Sequelize.TEXT,
        allowNull: true,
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

    await queryInterface.addIndex('audit_logs', ['action']);
    await queryInterface.addIndex('audit_logs', ['entity_type']);
    await queryInterface.addIndex('audit_logs', ['entity_id']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('audit_logs');
  },
};