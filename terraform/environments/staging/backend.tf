terraform {
  backend "s3" {
    bucket  = "portfolio-tfstate"
    key     = "staging/terraform.tfstate"
    region  = "us-east-1"
    profile = "floci"

    endpoints = {
      s3  = "http://127.0.0.1:4568"
      sts = "http://127.0.0.1:4568"
    }

    skip_credentials_validation = true
    skip_region_validation      = true
    skip_metadata_api_check     = true
    skip_requesting_account_id  = true
    use_path_style              = true
    use_lockfile                = true
  }
}
