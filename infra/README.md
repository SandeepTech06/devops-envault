# EnVault AWS infrastructure

Terraform creates a VPC, public subnet, internet gateway and route, a security group, an Ubuntu EC2 instance, and an Elastic IP. SSH is restricted to your IP. The app port 3000 is open for the Dockerized EnVault app.

## Requirements

- Terraform 1.5 or later.
- AWS credentials configured locally (AWS CLI profile or environment variables).
- An existing EC2 key pair in the selected region. Terraform does not create or upload private keys.

## Enter your settings

Copy the example file to `terraform.tfvars` and replace the key pair name and SSH CIDR with your values:

```powershell
Copy-Item terraform.tfvars.example terraform.tfvars
```

`terraform.tfvars` is ignored by Git. Alternatively, skip the file and Terraform will prompt for the required `key_name` and `ssh_cidr` values when you run `terraform plan` or `terraform apply`.

## Create the infrastructure

Run these commands from `infra/`:

```sh
terraform init
terraform fmt -recursive
terraform validate
terraform plan
terraform apply
```

Review the plan before confirming `apply`. Terraform prints the instance ID, Elastic IP, app URL, and SSH command. The app URL assumes the Docker container is running and listening on port 3000.

## Remove the infrastructure

```sh
terraform destroy
```

## Terraform Docker image

The Terraform files are also packaged separately from the EnVault app image:

```sh
docker build -t sandeep605/devops-envault:terraform .
docker push sandeep605/devops-envault:terraform
```

The image contains the Terraform configuration and CLI. It does not contain AWS credentials, `terraform.tfvars`, or Terraform state. Supply credentials and variable values securely when running Terraform, and keep state in a persistent or remote backend.
