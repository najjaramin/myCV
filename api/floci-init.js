const {
    SQSClient,
    CreateQueueCommand
} = require('@aws-sdk/client-sqs');

const client = new SQSClient({
    region: process.env.AWS_REGION,
    endpoint: process.env.AWS_ENDPOINT_URL
});

async function init() {
    try {
        const result = await client.send(
            new CreateQueueCommand({
                QueueName: 'portfolio-notifications'
            })
        );

        console.log('Queue SQS prête :', result.QueueUrl);
    } catch (error) {
        console.error(
            'Erreur initialisation SQS :',
            error.message
        );

        process.exitCode = 1;
    } finally {
        client.destroy();
    }
}

init();
