# Kafka Learning Project - Database Setup

## Project Structure

```
kafka/
├── database/                      # ORM & Database layer
│   ├── config.js                 # Sequelize configuration
│   ├── index.js                  # Database initialization & exports
│   └── models/
│       ├── ConsumedMessage.js    # Consumed messages model
│       └── Order.js              # Orders model
├── config/
│   ├── kafka.js                  # Kafka producer/consumer setup
│   ├── logger.js                 # Logging utility with colors
│   └── db.js                     # Legacy DB (kept for reference)
├── producers/
│   └── index.js                  # Kafka producer with Express API
├── consumers/
│   └── index.js                  # Kafka consumer with DB storage
└── package.json
```

## Database Models

### ConsumedMessage
Stores all messages consumed from Kafka topics.

**Schema:**
```
- id (INTEGER, PK, auto-increment)
- topic (VARCHAR 255, NOT NULL)
- partition (INTEGER, NOT NULL)
- offset (BIGINT, NOT NULL)
- timestamp (DATE, NOT NULL)
- message_data (JSONB, NOT NULL)
- consumed_at (DATE, DEFAULT NOW)
- UNIQUE(topic, partition, offset)
```

### Order
Stores order payloads from consumed messages.

**Schema:**
```
- id (INTEGER, PK, auto-increment)
- order_id (VARCHAR 255)
- product (VARCHAR 255)
- quantity (INTEGER)
- raw_data (JSONB, NOT NULL)
- created_at (DATE, DEFAULT NOW)
- updated_at (DATE, DEFAULT NOW)
```

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Start services
```bash
docker-compose up -d
```

### 3. Run producer (development mode)
```bash
npm run producer:dev
```

### 4. Run consumer (development mode)
```bash
npm run consumer:dev
```

### 5. Send test orders
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"orderId": 123, "product": "Laptop", "quantity": 1}'
```

## ORM Benefits

- **Type Safety**: Models define schema with validation
- **Migrations**: Easy schema changes with version control
- **Hooks**: Pre/post save, update, delete operations
- **Relationships**: Define relationships between models
- **Transactions**: ACID compliance for multi-table operations
- **Seeding**: Generate test data easily

## Database Connection

**Host:** localhost
**Port:** 5432
**Database:** kafka_demo
**Username:** postgres
**Password:** postgres

Connect with DBeaver using JDBC URL:
```
jdbc:postgresql://localhost:5432/kafka_demo
```

## Environment Variables

```bash
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=kafka_demo
KAFKAJS_NO_PARTITIONER_WARNING=1
```

## Sequelize Commands (Optional)

Generate migrations:
```bash
npx sequelize-cli migration:generate --name create-orders
```

Run migrations:
```bash
npx sequelize-cli db:migrate
```

Create seeder:
```bash
npx sequelize-cli seed:generate --name demo-orders
```
