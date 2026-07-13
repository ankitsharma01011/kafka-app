const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./swagger");
const orderRoutes = require("./routes/orders");
const dataRoutes = require("./routes/data");
const logger = require("../config/logger");

function createApp() {
  const app = express();

  // Middleware
  app.use(express.json());

  // Swagger UI
  app.use("/api-docs", swaggerUi.serve);
  app.get("/api-docs", swaggerUi.setup(swaggerSpecs, { explorer: true }));

  // Routes
  app.use("/orders", orderRoutes);
  app.use("/api", dataRoutes);

  // Root endpoint with API info
  app.get("/", (req, res) => {
    res.json({
      name: "Kafka Learning API",
      version: "1.0.0",
      description: "REST API for Kafka Producer/Consumer with Message and Order Management",
      endpoints: {
        publish_order: "POST /orders",
        get_messages: "GET /api/messages",
        get_message: "GET /api/messages/:id",
        get_orders: "GET /api/orders",
        get_order: "GET /api/orders/:id",
        stats: "GET /api/stats",
        docs: "GET /api-docs",
        health: "GET /health",
      },
    });
  });

  // Health check endpoint
  app.get("/health", (req, res) => {
    res.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
    });
  });

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({
      success: false,
      error: "Route not found",
      path: req.path,
      method: req.method,
      availableEndpoints: {
        docs: "/api-docs",
        api: "/api",
      },
    });
  });

  return app;
}

module.exports = createApp;
