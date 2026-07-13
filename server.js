const logger = require("./config/logger");
const { initializeDatabase } = require("./database");

async function startServer() {
  try {
    logger.section("SYSTEM STARTUP");

    // Initialize database
    logger.info("Initializing database...");
    await initializeDatabase();

    // Create Express app
    const createApp = require("./api");
    const app = createApp();

    // Start Express server
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      logger.success(`Express API server running on port ${port}`);
      logger.info(`API Documentation: http://localhost:${port}/api-docs\n`);
    });

    // Start Kafka Producer
    logger.section("KAFKA PRODUCER INITIALIZATION");
    const startProducer = require("./producers");
    await startProducer();

    // Start Kafka Consumer
    logger.section("KAFKA CONSUMER INITIALIZATION");
    const startConsumer = require("./consumers");
    await startConsumer();

    logger.section("SYSTEM READY");
    logger.success("All services started successfully!");
    logger.divider();
  } catch (error) {
    logger.error("Failed to start system: " + error.message);
    process.exit(1);
  }
}

// Graceful shutdown
process.on("SIGINT", async () => {
  logger.section("SYSTEM SHUTDOWN");
  logger.warn("Received shutdown signal...");

  try {
    const { consumer } = require("./config/kafka");
    const { closeDatabase } = require("./database");

    await consumer.disconnect();
    await closeDatabase();

    logger.success("All services shut down gracefully");
    process.exit(0);
  } catch (error) {
    logger.error("Error during shutdown: " + error.message);
    process.exit(1);
  }
});

startServer();
