'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Review extends Model {
    static associate(models) {
      // Review belongs to a submission
      Review.belongsTo(models.Submission, {
        foreignKey: 'submission_id',
        as: 'submission',
      });

      // Review belongs to a reviewer
      Review.belongsTo(models.ReviewerUser, {
        foreignKey: 'reviewer_id',
        as: 'reviewer',
      });
    }
  }

  Review.init(
    {
      submission_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      reviewer_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      score: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 0,
          max: 100,
        },
      },

      decision: {
        type: DataTypes.ENUM('accepted', 'rejected'),
        allowNull: false,
      },

      feedback: {
        type: DataTypes.TEXT,
        allowNull: true,
      },

      reviewed_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Review',
      tableName: 'reviews',
      timestamps: true,
    }
  );

  return Review;
};