const sequelize = require("./config");
const OrderModel = require("./models/Order");
const logger = require("../config/logger");

// Initialize models
const Order = OrderModel(sequelize);

// Database initialization
async function initializeDatabase() {
  try {
    await sequelize.authenticate();
    logger.success("Database connection established");

    // Sync models with database
    await sequelize.sync({ alter: false });
    logger.success("Database schema synchronized");
  } catch (error) {
    logger.error("Database initialization failed: " + error.message);
    throw error;
  }
}

// Save order
async function saveOrder(orderData) {
  try {
    const { orderId, product, quantity } = orderData;
    await Order.create({
      orderId,
      product,
      quantity,
      rawData: orderData,
    });
  } catch (error) {
    logger.error("Error saving order: " + error.message);
  }
}

// Close database connection
async function closeDatabase() {
  try {
    await sequelize.close();
    logger.success("Database connection closed");
  } catch (error) {
    logger.error("Error closing database: " + error.message);
  }
}

module.exports = {
  sequelize,
  Order,
  initializeDatabase,
  saveOrder,
  closeDatabase,
};
