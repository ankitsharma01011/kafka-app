const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Order = sequelize.define(
    "Order",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      orderId: {
        type: DataTypes.STRING(255),
        field: "order_id",
      },
      product: {
        type: DataTypes.STRING(255),
      },
      quantity: {
        type: DataTypes.INTEGER,
      },
      rawData: {
        type: DataTypes.JSONB,
        allowNull: false,
        field: "raw_data",
      },
      createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: "created_at",
      },
      updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: "updated_at",
      },
    },
    {
      tableName: "orders",
      timestamps: false,
      indexes: [
        {
          fields: ["order_id"],
        },
        {
          fields: ["created_at"],
        },
      ],
    }
  );

  return Order;
};
