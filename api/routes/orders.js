const express = require("express");
const { publishOrder } = require("../controllers/orderController");

const router = express.Router();

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Publish a new order to Kafka
 *     description: Publishes an order message to the Kafka 'orders' topic
 *     tags:
 *       - Orders
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Order'
 *           example:
 *             orderId: "123"
 *             product: "Laptop"
 *             quantity: 1
 *     responses:
 *       201:
 *         description: Order published successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PublishedOrder'
 *       400:
 *         description: Invalid order payload
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/", publishOrder);

module.exports = router;
