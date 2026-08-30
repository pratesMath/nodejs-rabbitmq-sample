<h1 align="center">NodeJS RabbitMQ Sample</h1>

**Description**: It's a simple sample of how to use RabbitMQ, exploring pub/sub pattern (or producer/consumer). No framework (only amqplib and typescript).

## Getting started

Follow step by step below to execute this sample correctly:

```SH
# clone this project
git clone https://github.com/pratesMath/nodejs-rabbitmq-sample.git
# copy .env.example content to .env file
cp .env.example .env
# Use docker to run RabbitMQ (docker-compose.yaml)
docker compose up -d
# Run producer (modify the message) -> remember to convert to string
pnpm run dev:producer
# Run consumer (comment and uncomment ack() method)
pnpm run dev:consumer
```

**RabbitMQ** access: http://localhost:15672 (user = user, password = password)

<br>
<div align="center">
  <h2>Thanks 2 everyone!</h2>
  <p>Made w/ 💙 by <a href="https://github.com/pratesMath">pratesMath</a>.</p>
</div>
