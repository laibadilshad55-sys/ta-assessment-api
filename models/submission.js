'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Submission extends Model {
    static associate(models) {
      // Submission belongs to a candidate
      Submission.belongsTo(models.Candidate, {
        foreignKey: 'candidate_id',
        as: 'candidate',
      });

      // Submission belongs to an assessment
      Submission.belongsTo(models.AssessmentBrief, {
        foreignKey: 'assessment_brief_id',
        as: 'assessment',
      });

      // Submission has one review
      Submission.hasOne(models.Review, {
        foreignKey: 'submission_id',
        as: 'review',
      });
    }
  }

  Submission.init(
    {
      candidate_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      assessment_brief_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      work_link: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },

      file_reference: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      time_taken: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      notes: {
        type: DataTypes.TEXT,
        allowNull: true,
      },

      challenges: {
        type: DataTypes.TEXT,
        allowNull: true,
      },

      status: {
        type: DataTypes.ENUM(
          'submitted',
          'under_review',
          'accepted',
          'rejected'
        ),
        allowNull: false,
        defaultValue: 'submitted',
      },

      submitted_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Submission',
      tableName: 'submissions',
      timestamps: true,
    }
  );

  return Submission;
};