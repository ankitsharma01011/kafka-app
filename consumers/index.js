const { consumer } = require("../config/kafka");
const {
  initializeDatabase,
  saveOrder,
  closeDatabase,
} = require("../database");
const logger = require("../config/logger");

/**
 * Start Kafka Consumer
 * Subscribes to messages and saves order payloads to database
 * (Messages are read from Kafka topic via Kowl or direct consumer)
 */
async function startConsumer() {
  try {
    await consumer.connect();
    logger.success("Kafka Consumer connected");

    await consumer.subscribe({
      topic: "orders",
      // fromBeginning: true  // Read all messages from the start
    });

    logger.info("Subscribed to 'orders' topic. Waiting for messages...\n");

    await consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        const parsedValue = JSON.parse(message.value.toString());
        const timestamp = new Date(parseInt(message.timestamp)).toISOString();

        logger.consumed({
          topic,
          partition,
          offset: message.offset,
          timestamp,
          data: parsedValue,
        });

        // Save order payload to database
        await saveOrder(parsedValue);
        logger.saved("orders table");
      },
    });
  } catch (error) {
    logger.error("Failed to start consumer: " + error.message);
    throw error;
  }
}

// Graceful shutdown (if run independently)
process.on("SIGINT", async () => {
  logger.section("CONSUMER SHUTDOWN");
  logger.warn("Received shutdown signal...");
  await consumer.disconnect();
  await closeDatabase();
  logger.success("Consumer disconnected and database closed");
  process.exit(0);
});

// Allow running independently or as a module
if (require.main === module) {
  logger.section("KAFKA CONSUMER STARTUP");
  initializeDatabase()
    .then(() => startConsumer())
    .catch((error) => {
      logger.error("Failed to start consumer: " + error.message);
      process.exit(1);
    });
}

module.exports = startConsumer;
