output "bucket_name" {
  value = module.storage.bucket_name
}

output "queue_name" {
  value = module.messaging.queue_name
}

output "table_name" {
  value = module.database.table_name
}
