import amqp, { type Channel, type ChannelModel, type Message } from 'amqplib';

export class RabbitMQServerConsumer {
	private connection!: ChannelModel;
	private channel!: Channel;

	async start(): Promise<void> {
		const url = process.env.RABBITMQ_URL || '';

		this.connection = await amqp.connect(url);
		this.channel = await this.connection.createChannel();
		console.log('RabbitMQ connected succesfully');
	}

	async consume(queue: string, callback: (message: Message) => void) {
		return this.channel.consume(queue, (message: any | null) => {
			callback(message);
			// after read "message", remove from queue using "ack" method. Use this carefully
			this.channel.ack(message);
		});
	}
}

enum RabbitMQQueuesEnum {
	RABBITMQ_QUEUE = 'rabbitmq_queue',
}

(async () => {
	const rabbitMQServerConsumer = new RabbitMQServerConsumer();
	await rabbitMQServerConsumer.start(); // Start connection

	// consume from queue
	const wasConsumed = rabbitMQServerConsumer.consume(
		RabbitMQQueuesEnum.RABBITMQ_QUEUE,
		(message: Message) => {
			console.log(message.content.toString());
		}
	);

	console.log(wasConsumed);
})();
