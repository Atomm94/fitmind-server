import { Injectable, OnModuleInit } from '@nestjs/common';
import { connect } from 'amqp-connection-manager';

@Injectable()
export class RabbitMQService implements OnModuleInit {
    private connection: any;

    onModuleInit() {
        this.connection = connect([process.env.RABBITMQ_URL ?? 'amqp://localhost:5672']);
        console.log('Connected to RabbitMQ');
    }

    getConnection() {
        return this.connection;
    }
}
