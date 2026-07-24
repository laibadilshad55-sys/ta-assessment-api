'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ReviewerUser extends Model {
    static associate(models) {
      // One reviewer can review many submissions
      ReviewerUser.hasMany(models.Review, {
        foreignKey: 'reviewer_id',
        as: 'reviews',
      });
    }
  }

  ReviewerUser.init(
    {
      full_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },

      email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },

      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },

      role: {
        type: DataTypes.ENUM('reviewer', 'admin'),
        allowNull: false,
        defaultValue: 'reviewer',
      },

      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'ReviewerUser',
      tableName: 'reviewer_users',
      timestamps: true,
    }
  );

  return ReviewerUser;
};