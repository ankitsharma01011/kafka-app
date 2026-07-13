const { Order } = require("../../database");
const logger = require("../../config/logger");

/**
 * Get info about consumed messages
 * Messages are stored in Kafka topic - view via Kowl or direct consumer
 */
async function getAllMessages(req, res) {
  try {
    logger.success("Messages info requested");
    res.json({
      success: true,
      info: "Kafka messages are stored in the 'orders' topic",
      howToView: {
        kowl: "http://localhost:8080 (Redpanda Console)",
        directConsumer: "Use Kafka consumer client or CLI",
        inThisApp: "Check consumer logs in terminal",
      },
      note: "Only order payloads are stored in the database (Orders table)",
    });
  } catch (error) {
    logger.error("Failed to fetch message info: " + error.message);
    res.status(500).json({
      success: false,
      error: "Failed to fetch message info",
      message: error.message,
    });
  }
}

/**
 * Get info about a specific message
 * Messages are in Kafka topic, not in database
 */
async function getMessageById(req, res) {
  try {
    const { id } = req.params;
    logger.success(`Message info requested for ID: ${id}`);
    res.json({
      success: true,
      info: "Kafka messages are stored in the 'orders' topic, not in database",
      howToFind: {
        byOffset: "Use Kafka consumer with specific offset",
        byTime: "Use Kafka consumer with timestamp filter",
        inKowl: "Search in Redpanda Console at http://localhost:8080",
      },
      messageId: id,
      note: "To find order payloads in database, use /api/orders/:id instead",
    });
  } catch (error) {
    logger.error("Failed to fetch message info: " + error.message);
    res.status(500).json({
      success: false,
      error: "Failed to fetch message info",
      message: error.message,
    });
  }
}

/**
 * Get all orders
 */
async function getAllOrders(req, res) {
  try {
    const orders = await Order.findAll({
      limit: 100,
      order: [["createdAt", "DESC"]],
    });

    logger.success(`Retrieved ${orders.length} orders`);
    res.json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    logger.error("Failed to fetch orders: " + error.message);
    res.status(500).json({
      success: false,
      error: "Failed to fetch orders",
      message: error.message,
    });
  }
}

/**
 * Get a specific order by ID
 */
async function getOrderById(req, res) {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: "Order not found",
      });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    logger.error("Failed to fetch order: " + error.message);
    res.status(500).json({
      success: false,
      error: "Failed to fetch order",
      message: error.message,
    });
  }
}

/**
 * Get stats
 */
async function getStats(req, res) {
  try {
    const totalOrders = await Order.count();

    res.json({
      success: true,
      data: {
        totalOrders,
        kafkaMessages: "View in Redpanda Console (http://localhost:8080) or Kafka topic 'orders'",
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    logger.error("Failed to fetch stats: " + error.message);
    res.status(500).json({
      success: false,
      error: "Failed to fetch stats",
      message: error.message,
    });
  }
}

module.exports = {
  getAllMessages,
  getMessageById,
  getAllOrders,
  getOrderById,
  getStats,
};
