import { type Consumer, type Producer } from "kafkajs";
export declare class KafkaProvider {
    private kafkaClient;
    private static instance;
    private producer;
    private consumers;
    private constructor();
    static getInstance(): KafkaProvider;
    getProducer(topic: string, messages: any[]): Promise<Producer>;
    getConsumer(groupId: string, topics: string[]): Promise<Consumer | undefined>;
}
//# sourceMappingURL=kafka.d.ts.map