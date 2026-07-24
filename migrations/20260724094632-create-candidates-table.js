'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('candidates', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },

      full_name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },

      email: {
        type: Sequelize.STRING(150),
        allowNull: false,
        unique: true
      },

      city: {
        type: Sequelize.STRING(100),
        allowNull: false
      },

      role: {
        type: Sequelize.STRING(100),
        allowNull: false
      },

      private_token: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },

      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    // Indexes
    await queryInterface.addIndex('candidates', ['private_token']);
    await queryInterface.addIndex('candidates', ['city']);
    await queryInterface.addIndex('candidates', ['role']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('candidates');
  }
};