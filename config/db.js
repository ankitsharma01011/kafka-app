const { Pool } = require("pg");
const logger = require("./logger");

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || "kafka_demo",
});

// Initialize database schema
async function initializeDatabase() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS consumed_messages (
        id SERIAL PRIMARY KEY,
        topic VARCHAR(255) NOT NULL,
        partition INTEGER NOT NULL,
        "offset" BIGINT NOT NULL,
        timestamp TIMESTAMPTZ NOT NULL,
        message_data JSONB NOT NULL,
        consumed_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE(topic, partition, "offset")
      );

      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        order_id VARCHAR(255),
        product VARCHAR(255),
        quantity INTEGER,
        raw_data JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_topic ON consumed_messages(topic);
      CREATE INDEX IF NOT EXISTS idx_timestamp ON consumed_messages(timestamp);
      CREATE INDEX IF NOT EXISTS idx_consumed_at ON consumed_messages(consumed_at);
      CREATE INDEX IF NOT EXISTS idx_orders_order_id ON orders(order_id);
      CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
    `);
    logger.success("Database schema initialized");
  } catch (error) {
    logger.error("Error initializing database: " + error.message);
  }
}

// Save consumed message to database
async function saveConsumedMessage(topic, partition, offset, timestamp, messageData) {
  try {
    await pool.query(
      `INSERT INTO consumed_messages (topic, partition, "offset", timestamp, message_data)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (topic, partition, "offset") DO NOTHING`,
      [topic, partition, offset, new Date(parseInt(timestamp)), messageData]
    );
  } catch (error) {
    logger.error("Error saving message to database: " + error.message);
  }
}

// Save order payload to orders table
async function saveOrder(orderData) {
  try {
    const { orderId, product, quantity } = orderData;
    await pool.query(
      `INSERT INTO orders (order_id, product, quantity, raw_data)
       VALUES ($1, $2, $3, $4)`,
      [orderId, product, quantity, orderData]
    );
  } catch (error) {
    logger.error("Error saving order to database: " + error.message);
  }
}

// Close database connection
async function closeDatabase() {
  await pool.end();
}

module.exports = {
  pool,
  initializeDatabase,
  saveConsumedMessage,
  saveOrder,
  closeDatabase,
};
