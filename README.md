# Kafka Learning App

A small full-stack learning project that demonstrates how to build a simple event-driven application with Apache Kafka, Node.js, Express, PostgreSQL, and Sequelize.

The application receives order requests through an API, publishes them to a Kafka topic, consumes the messages from Kafka, and stores the resulting order data in a PostgreSQL database.

## What this application does

This project is designed to show the flow of a basic message-driven architecture:

1. A client sends an order through an HTTP API.
2. The server publishes that order to the Kafka topic named `orders`.
3. A Kafka consumer reads the message.
4. The consumed payload is saved into the database.
5. The stored data can be viewed through API endpoints.

## Features

- REST API for publishing orders
- Kafka producer and consumer integration
- PostgreSQL persistence using Sequelize
- Message and order retrieval endpoints
- Swagger/OpenAPI documentation
- Docker-based local infrastructure for Kafka and PostgreSQL

## Project structure

```text
.
├── api/                  # Express routes, controllers, and Swagger setup
├── config/               # Kafka, database, and logger configuration
├── consumers/            # Kafka consumer startup logic
├── database/             # Sequelize models and DB initialization
├── producers/            # Kafka producer startup logic
├── server.js             # Main application bootstrap
├── docker-compose.yml    # Kafka, PostgreSQL, and console services
├── package.json          # Scripts and dependencies
└── API.md                # API reference details
```

## Prerequisites

Before running the app, make sure you have:

- Node.js (recommended: 18+)
- npm
- Docker Desktop or Docker Engine
- Docker Compose

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/ankitsharma01011/kafka-app.git
cd kafka-app
npm install
```

## Start the infrastructure services

This project uses Docker Compose to run PostgreSQL and Kafka locally.

```bash
docker-compose up -d
```

This starts:

- PostgreSQL on `localhost:5432`
- Kafka on `localhost:29092`
- Kafka UI/console on `http://localhost:8080`

## Run the application

Start the full app with:

```bash
npm start
```

For development mode with auto-reloading:

```bash
npm run start:dev
```

The app will:

- initialize the database
- start the Express server
- connect the Kafka producer
- connect the Kafka consumer

## Access the API

Once the server is running, open:

- API base URL: http://localhost:3000
- Swagger docs: http://localhost:3000/api-docs
- Health check: http://localhost:3000/health

## Example: publish an order

Use the following command to send a sample order:

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"orderId": "1001", "product": "Laptop", "quantity": 1}'
```

Expected response:

```json
{
  "success": true,
  "message": "Order published successfully",
  "data": {
    "orderId": "1001",
    "product": "Laptop",
    "quantity": 1
  }
}
```

## Available endpoints

### Orders

- `POST /orders` — publish a new order to Kafka

### Messages

- `GET /api/messages` — get all consumed messages
- `GET /api/messages/:id` — get a single consumed message

### Orders from database

- `GET /api/orders` — get all stored orders
- `GET /api/orders/:id` — get a single stored order

### System

- `GET /api/stats` — view counts of messages and orders
- `GET /health` — health status check

## Database

The project uses PostgreSQL with Sequelize.

Default database configuration:

- Host: `localhost`
- Port: `5432`
- Database: `kafka_demo`
- Username: `postgres`
- Password: `postgres`

## How the app works internally

### 1. API layer
The Express server exposes endpoints for interacting with the system.

### 2. Producer layer
The Kafka producer sends order messages to the `orders` topic.

### 3. Consumer layer
The Kafka consumer subscribes to the `orders` topic and processes each message.

### 4. Database layer
Consumed order data is stored in PostgreSQL through Sequelize models.

## Useful scripts

```bash
npm start
npm run start:dev
npm run producer
npm run producer:dev
npm run consumer
npm run consumer:dev
```

## Troubleshooting

### Kafka connection issues
Check whether Docker containers are running:

```bash
docker ps
```

If services are not up, restart them:

```bash
docker-compose down
docker-compose up -d
```

### Database connection issues
Make sure PostgreSQL is running and that the credentials in the configuration match the Docker environment.

### Port conflicts
If `3000`, `5432`, or `9092` are already in use, adjust the ports in `docker-compose.yml` or the application configuration.

## Notes

This repository is primarily a learning project that demonstrates:

- Kafka messaging basics
- producer/consumer patterns
- event-driven application architecture
- data persistence after consuming events

It is a practical starting point for understanding how real-world systems use Kafka for asynchronous communication.
