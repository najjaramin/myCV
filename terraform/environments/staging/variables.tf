variable "aws_region" {
  description = "Region AWS locale"
  type        = string
  default     = "us-east-1"
}

variable "floci_endpoint" {
  description = "Adresse du cloud local Floci"
  type        = string
  default     = "http://127.0.0.1:4568"
}

variable "project_name" {
  description = "Nom du projet"
  type        = string
  default     = "portfolio-staging"
}
