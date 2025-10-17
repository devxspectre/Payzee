import { Kafka, type Consumer, type Producer } from "kafkajs";
import { logger } from "../http/index.js";

export class KafkaProvider {
  private kafkaClient: Kafka;
  private static instance: KafkaProvider;
  private producer: Producer | null = null;
  private consumers: Map<string, Consumer> = new Map();
  private constructor() {
    this.kafkaClient = new Kafka({
      clientId: "database",
      brokers: ["kafka:9092"],
    });
  }

  static getInstance() {
    if (!KafkaProvider.instance) KafkaProvider.instance = new KafkaProvider();
    return KafkaProvider.instance;
  }

  public async getProducer(topic: string, messages: any[]) {
    if (!this.producer) {
      this.producer = this.kafkaClient.producer();
    }
    logger.info("Connecting kafka producer...");
    await this.producer.connect();
    logger.info("Connected...sending message");
    return this.producer;
  }

  public async getConsumer(groupId: string, topics: string[]) {
    if (this.consumers.has(groupId)) return this.consumers.get(groupId);

    const consumer = this.kafkaClient.consumer({
      groupId,
    });
    await consumer.connect();
    for (const topic of topics) {
      await consumer.subscribe({ topic, fromBeginning: false });
    }

    consumer.run({
      eachMessage: async ({ topic, partition, message: any }) => {
        logger.info(
          `Received message from topic: ${topic}, partition: ${partition}`,
        );
      },
    });
    this.consumers.set(groupId, consumer);
    return consumer;
  }
}
