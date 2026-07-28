variable "aws_region" {
  description = "AWS region for deployment"
  type        = string
  default     = "us-east-1"
}

variable "instance_type" {
  description = "EC2 instance size"
  type        = string
  default     = "t2.micro"
}

variable "app_name" {
  description = "Name tag for infrastructure resources"
  type        = string
  default     = "portfolio-3d"
}
