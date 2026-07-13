const { Kafka } = require("kafkajs");

// const kafka = new Kafka({
//   clientId: "kafka-app",
//   brokers: ["localhost:9092"],
// });

const kafka = new Kafka({
  clientId: 'kafka-app',
  brokers: ['localhost:29092'],
});

const producer = kafka.producer();
const consumer = kafka.consumer({ groupId: "order-group" });

module.exports = { kafka, producer, consumer };
