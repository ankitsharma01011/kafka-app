const { producer } = require("../config/kafka");
const logger = require("../config/logger");

/**
 * Start Kafka Producer
 * Initializes connection and logs ready state
 */
async function startProducer() {
  try {
    await producer.connect();
    logger.success("Kafka Producer connected");
    logger.info("Producer ready to accept messages from API\n");
  } catch (error) {
    logger.error("Failed to start producer: " + error.message);
    throw error;
  }
}

// Graceful shutdown (if run independently)
process.on("SIGINT", async () => {
  logger.section("PRODUCER SHUTDOWN");
  logger.warn("Received shutdown signal...");
  await producer.disconnect();
  logger.success("Producer disconnected");
  process.exit(0);
});

// Allow running independently or as a module
if (require.main === module) {
  logger.section("KAFKA PRODUCER STARTUP");
  startProducer().catch((error) => {
    logger.error("Failed to start producer: " + error.message);
    process.exit(1);
  });
}

module.exports = startProducer;
