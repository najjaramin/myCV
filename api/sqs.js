const { SQSClient, SendMessageCommand } = require('@aws-sdk/client-sqs');

async function sendContactNotification(contact) {
    if (!process.env.AWS_ENDPOINT_URL || !process.env.SQS_QUEUE_URL) {
        return null;
    }

    const client = new SQSClient({
        region: process.env.AWS_REGION || 'us-east-1',
        endpoint: process.env.AWS_ENDPOINT_URL,
        credentials: {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'test',
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'test'
        },
        maxAttempts: 2
    });

    try {
        return await client.send(new SendMessageCommand({
            QueueUrl: process.env.SQS_QUEUE_URL,
            MessageBody: JSON.stringify({
                type: 'NEW_CONTACT',
                contactId: contact.id
            })
        }), { abortSignal: AbortSignal.timeout(5000) });
    } finally {
        client.destroy();
    }
}

module.exports = { sendContactNotification };
