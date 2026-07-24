'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class AssessmentBrief extends Model {
    static associate(models) {
      // One assessment can have many submissions
      AssessmentBrief.hasMany(models.Submission, {
        foreignKey: 'assessment_brief_id',
        as: 'submissions',
      });
    }
  }

  AssessmentBrief.init(
    {
      title: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },

      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },

      instructions: {
        type: DataTypes.TEXT,
        allowNull: false,
      },

      deadline: {
        type: DataTypes.DATE,
        allowNull: false,
      },

      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active',
      },
    },
    {
      sequelize,
      modelName: 'AssessmentBrief',
      tableName: 'assessment_briefs',
      timestamps: true,
    }
  );

  return AssessmentBrief;
};