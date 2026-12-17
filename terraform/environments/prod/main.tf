module "storage" {
  source      = "../../modules/s3"
  bucket_name = "${var.project_name}-bucket"
}

module "messaging" {
  source     = "../../modules/sqs"
  queue_name = "${var.project_name}-queue"
}

module "database" {
  source     = "../../modules/dynamodb"
  table_name = "${var.project_name}-contacts"
}
