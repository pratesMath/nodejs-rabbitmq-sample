import amqp, { type Channel, type ChannelModel } from 'amqplib';

export class RabbitMQServerProducer {
	private connection!: ChannelModel;
	private channel!: Channel;

	async start(): Promise<void> {
		const url = process.env.RABBITMQ_URL || '';

		this.connection = await amqp.connect(url);
		this.channel = await this.connection.createChannel();
		console.log('RabbitMQ connected succesfully');
	}

	async publish(queue: string, message: string) {
		return this.channel.sendToQueue(queue, Buffer.from(message));
	}
}

enum RabbitMQQueuesEnum {
	RABBITMQ_QUEUE = 'rabbitmq_queue',
}

(async () => {
	const rabbitMQServerProducer = new RabbitMQServerProducer();
	await rabbitMQServerProducer.start(); // Start connection

	const user = { name: 'John Doe', email: 'john.doe@acme.com' };
	// send to queue
	const wasSent = rabbitMQServerProducer.publish(RabbitMQQueuesEnum.RABBITMQ_QUEUE, JSON.stringify(user));

	console.log(wasSent);
})();
