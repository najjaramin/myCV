const assert = require('node:assert/strict');
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const {
    SQSClient,
    ReceiveMessageCommand
} = require('@aws-sdk/client-sqs');

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

const sqs = new SQSClient({
    region: process.env.AWS_REGION,
    endpoint: process.env.AWS_ENDPOINT_URL
});

async function testIntegration() {
    try {
        const contact = {
            name: 'Test Cloud CI',
            email: 'ci@example.com',
            message: 'Test integration Express PostgreSQL Floci'
        };

        const response = await fetch(
            'http://127.0.0.1:4000/api/contact',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(contact)
            }
        );

        const result = await response.json();

        assert.equal(response.status, 201);
        assert.equal(result.success, true);
        assert.equal(result.notificationQueued, true);

        console.log('PASS: API Express');

        const saved = await prisma.contactMessage.findUnique({
            where: { id: result.id }
        });

        assert.ok(saved);
        assert.equal(saved.email, contact.email);
        assert.equal(saved.message, contact.message);

        console.log('PASS: PostgreSQL');

        const received = await sqs.send(
            new ReceiveMessageCommand({
                QueueUrl: process.env.SQS_QUEUE_URL,
                MaxNumberOfMessages: 10,
                WaitTimeSeconds: 5
            })
        );

        const messages = (received.Messages || []).map(
            msg => JSON.parse(msg.Body)
        );

        const found = messages.some(
            msg => msg.type === 'NEW_CONTACT'
                && msg.contactId === result.id
        );

        assert.ok(found, 'Notification SQS introuvable');

        console.log('PASS: Floci SQS');
        console.log('SUCCESS: Cloud integration test');

    } finally {
        sqs.destroy();
        await prisma.$disconnect();
    }
}

testIntegration().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
