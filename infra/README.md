# EC2 infrastructure

This Terraform config creates a VPC, public subnet, internet gateway, SSH security group, Ubuntu EC2 instance, and Elastic IP.

## Before you start

- Configure AWS credentials with the AWS CLI or environment variables.
- Create an EC2 key pair in the selected AWS region.
- Use your public IPv4 address with `/32` for `ssh_cidr` (for example, `203.0.113.10/32`).

## Deploy

From this directory, run:

```sh
terraform init
terraform plan -var="key_name=YOUR_EC2_KEY_PAIR" -var="ssh_cidr=YOUR_PUBLIC_IP/32"
terraform apply -var="key_name=YOUR_EC2_KEY_PAIR" -var="ssh_cidr=YOUR_PUBLIC_IP/32"
```

Terraform prints the instance ID, Elastic IP, and an SSH command. Replace `<path-to-private-key>` in that command with the path to your private key.

To remove the resources when finished:

```sh
terraform destroy -var="key_name=YOUR_EC2_KEY_PAIR" -var="ssh_cidr=YOUR_PUBLIC_IP/32"
```

The AWS region defaults to `us-east-1`; override it with `-var="aws_region=YOUR_REGION"` if needed. The instance type defaults to `t3.micro`.
