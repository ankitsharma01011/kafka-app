const { producer } = require("../../config/kafka");
const logger = require("../../config/logger");

/**
 * Publish a new order to Kafka
 */
async function publishOrder(req, res) {
  try {
    const order = req.body;

    // Validate order data
    if (!order.orderId || !order.product || order.quantity === undefined) {
      logger.warn("Invalid order payload");
      return res.status(400).json({
        error: "Missing required fields: orderId, product, quantity",
      });
    }

    logger.section("NEW ORDER RECEIVED");
    logger.info("Publishing message to Kafka...");
    logger.consumed({
      topic: "orders",
      partition: "auto",
      offset: "pending",
      timestamp: new Date().toISOString(),
      data: order,
    });

    // Publish to Kafka
    await producer.send({
      topic: "orders",
      messages: [
        {
          value: JSON.stringify(order),
        },
      ],
    });

    logger.success("Order event published to Kafka");
    logger.divider();

    res.status(201).json({
      success: true,
      message: "Order published successfully",
      data: order,
    });
  } catch (error) {
    logger.error("Failed to publish order: " + error.message);
    res.status(500).json({
      success: false,
      error: "Failed to publish order",
      message: error.message,
    });
  }
}

module.exports = {
  publishOrder,
};
