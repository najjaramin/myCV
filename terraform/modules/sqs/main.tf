terraform {
  required_providers {
    aws = {
      source = "hashicorp/aws"
    }
  }
}

variable "queue_name" {
  type = string
}

resource "aws_sqs_queue" "this" {
  name                    = var.queue_name
  sqs_managed_sse_enabled = true
}

output "queue_name" {
  value = aws_sqs_queue.this.name
}
