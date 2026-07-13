# API Documentation

## Overview

The Kafka Learning API provides REST endpoints to publish orders to Kafka and retrieve consumed messages and stored orders from the database.

## Architecture

```
api/
├── index.js              # Express app factory
├── swagger.js            # Swagger/OpenAPI configuration
├── routes/
│   ├── orders.js         # Order publishing endpoints
│   └── data.js           # Data retrieval endpoints
└── controllers/
    ├── orderController.js    # Order business logic
    └── messageController.js  # Message & data queries
```

## Installation & Setup

```bash
# Install dependencies
npm install

# Start producer with API server (development)
npm run producer:dev

# In another terminal, start consumer
npm run consumer:dev
```

## Endpoints

### 1. Publish Order
```
POST /orders
```

**Request:**
```json
{
  "orderId": "123",
  "product": "Laptop",
  "quantity": 1
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Order published successfully",
  "data": {
    "orderId": "123",
    "product": "Laptop",
    "quantity": 1
  }
}
```

---

### 2. Get All Messages
```
GET /api/messages
```

**Response (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": 1,
      "topic": "orders",
      "partition": 0,
      "offset": 123,
      "timestamp": "2026-07-13T12:08:55.000Z",
      "messageData": {
        "orderId": "123",
        "product": "Laptop",
        "quantity": 1
      },
      "consumedAt": "2026-07-13T12:08:55.000Z"
    }
  ]
}
```

---

### 3. Get Message by ID
```
GET /api/messages/{id}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "topic": "orders",
    "partition": 0,
    "offset": 123,
    "timestamp": "2026-07-13T12:08:55.000Z",
    "messageData": {
      "orderId": "123",
      "product": "Laptop",
      "quantity": 1
    },
    "consumedAt": "2026-07-13T12:08:55.000Z"
  }
}
```

---

### 4. Get All Orders
```
GET /api/orders
```

**Response (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": 1,
      "orderId": "123",
      "product": "Laptop",
      "quantity": 1,
      "rawData": {
        "orderId": "123",
        "product": "Laptop",
        "quantity": 1
      },
      "createdAt": "2026-07-13T12:08:55.000Z",
      "updatedAt": "2026-07-13T12:08:55.000Z"
    }
  ]
}
```

---

### 5. Get Order by ID
```
GET /api/orders/{id}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "orderId": "123",
    "product": "Laptop",
    "quantity": 1,
    "rawData": {
      "orderId": "123",
      "product": "Laptop",
      "quantity": 1
    },
    "createdAt": "2026-07-13T12:08:55.000Z",
    "updatedAt": "2026-07-13T12:08:55.000Z"
  }
}
```

---

### 6. Get Statistics
```
GET /api/stats
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalMessages": 50,
    "totalOrders": 50,
    "timestamp": "2026-07-13T12:08:55.000Z"
  }
}
```

---

### 7. Health Check
```
GET /health
```

**Response (200):**
```json
{
  "status": "healthy",
  "timestamp": "2026-07-13T12:08:55.000Z"
}
```

---

### 8. API Info
```
GET /
```

**Response (200):**
```json
{
  "name": "Kafka Learning API",
  "version": "1.0.0",
  "description": "REST API for Kafka Producer/Consumer with Message and Order Management",
  "endpoints": {
    "publish_order": "POST /orders",
    "get_messages": "GET /api/messages",
    "get_message": "GET /api/messages/:id",
    "get_orders": "GET /api/orders",
    "get_order": "GET /api/orders/:id",
    "stats": "GET /api/stats",
    "docs": "GET /api-docs",
    "health": "GET /health"
  }
}
```

---

## Swagger UI

Access the interactive API documentation at:

```
http://localhost:3000/api-docs
```

This provides:
- ✅ Full API documentation
- ✅ Request/response examples
- ✅ Try-it-out functionality
- ✅ Schema definitions
- ✅ Error descriptions

## Testing with cURL

### Publish an order
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"orderId": "456", "product": "Monitor", "quantity": 2}'
```

### Get all orders
```bash
curl http://localhost:3000/api/orders
```

### Get specific order
```bash
curl http://localhost:3000/api/orders/1
```

### Get all messages
```bash
curl http://localhost:3000/api/messages
```

### Get stats
```bash
curl http://localhost:3000/api/stats
```

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error title",
  "message": "Detailed error message"
}
```

**Common HTTP Status Codes:**
- `200` - OK
- `201` - Created
- `400` - Bad Request (invalid input)
- `404` - Not Found
- `500` - Internal Server Error

## Code Organization

### Controllers (`api/controllers/`)
Business logic for handling requests:
- `orderController.js` - Handles order publishing
- `messageController.js` - Handles data queries

### Routes (`api/routes/`)
Define API endpoints:
- `orders.js` - Order endpoints
- `data.js` - Data retrieval endpoints

### Main App (`api/index.js`)
Express app factory that:
- Configures middleware
- Sets up routes
- Integrates Swagger UI
- Handles errors

## Adding New Endpoints

1. **Create controller function** in `api/controllers/`
2. **Add JSDoc comments** with `@swagger` tags
3. **Create/update routes** in `api/routes/`
4. **Import routes** in `api/index.js`
5. **Swagger documentation auto-generates**

Example:
```javascript
/**
 * @swagger
 * /api/new-endpoint:
 *   get:
 *     summary: Get something
 *     tags:
 *       - Category
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/new-endpoint", controller);
```
