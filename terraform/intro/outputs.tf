output "bucket_name" {
  value = aws_s3_bucket.portfolio.bucket
}

output "queue_name" {
  value = aws_sqs_queue.notifications.name
}

output "dynamodb_table_name" {
  value = aws_dynamodb_table.contacts.name
}
