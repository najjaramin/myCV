resource "aws_s3_bucket" "portfolio" {
  bucket = "${var.project_name}-bucket"
}

resource "aws_sqs_queue" "notifications" {
  sqs_managed_sse_enabled = true
  name                    = "${var.project_name}-queue"
}

resource "aws_dynamodb_table" "contacts" {
  name         = "${var.project_name}-contacts"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}
