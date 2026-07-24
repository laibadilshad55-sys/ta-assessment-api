'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Candidate extends Model {
    static associate(models) {
      // A candidate can have many submissions
      Candidate.hasMany(models.Submission, {
        foreignKey: 'candidate_id',
        as: 'submissions',
      });
    }
  }

  Candidate.init(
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

      city: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      role: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      private_token: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
      },
    },
    {
      sequelize,
      modelName: 'Candidate',
      tableName: 'candidates',
      timestamps: true,
    }
  );

  return Candidate;
};