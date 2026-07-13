const express = require("express");
const {
  getAllMessages,
  getMessageById,
  getAllOrders,
  getOrderById,
  getStats,
} = require("../controllers/messageController");

const router = express.Router();

/**
 * @swagger
 * /api/messages:
 *   get:
 *     summary: Get info about Kafka messages
 *     description: Kafka messages are stored in the 'orders' topic. View them via Redpanda Console or Kafka consumer CLI
 *     tags:
 *       - Messages
 *     responses:
 *       200:
 *         description: Information about where to find Kafka messages
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 info:
 *                   type: string
 *                 howToView:
 *                   type: object
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/messages", getAllMessages);

/**
 * @swagger
 * /api/messages/{id}:
 *   get:
 *     summary: Get info about a specific Kafka message
 *     description: Kafka messages are stored in the 'orders' topic, not in the database. Use Kafka consumer or Redpanda Console to query by offset
 *     tags:
 *       - Messages
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The message offset or ID (messages are in Kafka, not DB)
 *     responses:
 *       200:
 *         description: Information about how to find a specific Kafka message
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       404:
 *         description: Message not found
 *       500:
 *         description: Server error
 */
router.get("/messages/:id", getMessageById);

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Get all orders
 *     description: Retrieves all orders stored in the database (limited to 100 most recent)
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         description: Successfully retrieved orders
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 count:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/OrderRecord'
 *       500:
 *         description: Server error
 */
router.get("/orders", getAllOrders);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get a specific order
 *     description: Retrieves a single order by ID
 *     tags:
 *       - Orders
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The order ID
 *     responses:
 *       200:
 *         description: Successfully retrieved order
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/OrderRecord'
 *       404:
 *         description: Order not found
 *       500:
 *         description: Server error
 */
router.get("/orders/:id", getOrderById);

/**
 * @swagger
 * /api/stats:
 *   get:
 *     summary: Get API statistics
 *     description: Returns statistics about consumed messages and orders
 *     tags:
 *       - Statistics
 *     responses:
 *       200:
 *         description: Successfully retrieved stats
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Stats'
 *       500:
 *         description: Server error
 */
router.get("/stats", getStats);

module.exports = router;
