const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Kafka Learning API",
      version: "1.0.0",
      description:
        "REST API for Kafka Producer/Consumer with Message and Order Management",
      contact: {
        name: "Ankit Sharma",
        email: "ankit@example.com",
      },
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development Server",
      },
    ],
    components: {
      schemas: {
        Order: {
          type: "object",
          required: ["orderId", "product", "quantity"],
          properties: {
            orderId: {
              type: "string",
              description: "Unique order identifier",
              example: "123",
            },
            product: {
              type: "string",
              description: "Product name",
              example: "Laptop",
            },
            quantity: {
              type: "integer",
              description: "Quantity ordered",
              example: 1,
            },
          },
        },
        PublishedOrder: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Order published successfully",
            },
            data: {
              $ref: "#/components/schemas/Order",
            },
          },
        },
        ConsumedMessageInfo: {
          type: "object",
          description: "Information about Kafka messages - stored in topic, not in database",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            info: {
              type: "string",
              example: "Kafka messages are stored in the 'orders' topic",
            },
            howToView: {
              type: "object",
              example: {
                kowl: "http://localhost:8080 (Redpanda Console)",
                directConsumer: "Use Kafka consumer client or CLI",
              },
            },
          },
        },
        OrderRecord: {
          type: "object",
          properties: {
            id: {
              type: "integer",
              example: 1,
            },
            orderId: {
              type: "string",
              example: "123",
            },
            product: {
              type: "string",
              example: "Laptop",
            },
            quantity: {
              type: "integer",
              example: 1,
            },
            rawData: {
              type: "object",
              example: {
                orderId: "123",
                product: "Laptop",
                quantity: 1,
              },
            },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2026-07-13T12:08:55.000Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2026-07-13T12:08:55.000Z",
            },
          },
        },
        Stats: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            data: {
              type: "object",
              properties: {
                totalOrders: {
                  type: "integer",
                  example: 50,
                },
                kafkaMessages: {
                  type: "string",
                  example: "View in Redpanda Console (http://localhost:8080) or Kafka topic 'orders'",
                },
                timestamp: {
                  type: "string",
                  format: "date-time",
                  example: "2026-07-13T12:08:55.000Z",
                },
              },
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            error: {
              type: "string",
              example: "Error description",
            },
            message: {
              type: "string",
              example: "Detailed error message",
            },
          },
        },
      },
    },
  },
  apis: [
    "./api/routes/*.js",
    "./api/controllers/*.js",
  ],
};

const specs = swaggerJsdoc(options);

module.exports = specs;
