const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ConsumedMessage = sequelize.define(
    "ConsumedMessage",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      topic: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      partition: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      offset: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      timestamp: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      messageData: {
        type: DataTypes.JSONB,
        allowNull: false,
        field: "message_data",
      },
      consumedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: "consumed_at",
      },
    },
    {
      tableName: "consumed_messages",
      timestamps: false,
      indexes: [
        {
          fields: ["topic"],
        },
        {
          fields: ["timestamp"],
        },
        {
          fields: ["consumed_at"],
        },
        {
          fields: ["topic", "partition", "offset"],
          unique: true,
        },
      ],
    }
  );

  return ConsumedMessage;
};
