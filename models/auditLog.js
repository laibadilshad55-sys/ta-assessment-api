'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class AuditLog extends Model {
    static associate(models) {
      // No direct associations required
    }
  }

  AuditLog.init(
    {
      action: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      entity_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      entity_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      performed_by: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      details: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'AuditLog',
      tableName: 'audit_logs',
      timestamps: true,
    }
  );

  return AuditLog;
};