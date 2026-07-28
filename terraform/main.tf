# Security Group to allow Web Traffic and SSH
resource "aws_security_group" "portfolio_sg" {
  name        = "${var.app_name}-sg"
  description = "Allow HTTP and SSH inbound traffic"

  ingress {
    description = "HTTP traffic"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "SSH access"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${var.app_name}-sg"
  }
}

# Get latest Ubuntu 22.04 AMI
data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"] # Canonical owner ID

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }
}

# AWS Key Pair using your local public key
resource "aws_key_pair" "portfolio_key" {
  key_name   = "portfolio-key"
  public_key = file("~/.ssh/portfolio_key.pub")
}

# EC2 Instance Creation
resource "aws_instance" "portfolio_server" {
  ami                    = data.aws_ami.ubuntu.id
  instance_type          = var.instance_type
  key_name               = aws_key_pair.portfolio_key.key_name
  vpc_security_group_ids = [aws_security_group.portfolio_sg.id]

  # User data script runs automatically when instance boots up
  user_data = <<-EOF
              #!/bin/bash
              sudo apt-get update -y
              sudo apt-get install -y docker.io
              sudo systemctl start docker
              sudo systemctl enable docker
              sudo docker run -d -p 80:80 YOUR_DOCKERHUB_USERNAME/portfolio-website:v1
              EOF

  tags = {
    Name = "${var.app_name}-server"
  }
}

# Output the Public IP address after creation
output "public_ip" {
  value       = aws_instance.portfolio_server.public_ip
  description = "Public IP address of the AWS EC2 Portfolio server"
}