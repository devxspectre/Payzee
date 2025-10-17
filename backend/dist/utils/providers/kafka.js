import { Kafka } from "kafkajs";
import { logger } from "../http/index.js";
export class KafkaProvider {
    kafkaClient;
    static instance;
    producer = null;
    consumers = new Map();
    constructor() {
        this.kafkaClient = new Kafka({
            clientId: "database",
            brokers: ["kafka:9092"],
        });
    }
    static getInstance() {
        if (!KafkaProvider.instance)
            KafkaProvider.instance = new KafkaProvider();
        return KafkaProvider.instance;
    }
    async getProducer(topic, messages) {
        if (!this.producer) {
            this.producer = this.kafkaClient.producer();
        }
        logger.info("Connecting kafka producer...");
        await this.producer.connect();
        logger.info("Connected...sending message");
        return this.producer;
    }
    async getConsumer(groupId, topics) {
        if (this.consumers.has(groupId))
            return this.consumers.get(groupId);
        const consumer = this.kafkaClient.consumer({
            groupId,
        });
        await consumer.connect();
        for (const topic of topics) {
            await consumer.subscribe({ topic, fromBeginning: false });
        }
        consumer.run({
            eachMessage: async ({ topic, partition, message: any }) => {
                logger.info(`Received message from topic: ${topic}, partition: ${partition}`);
            },
        });
        this.consumers.set(groupId, consumer);
        return consumer;
    }
}
//# sourceMappingURL=kafka.js.map