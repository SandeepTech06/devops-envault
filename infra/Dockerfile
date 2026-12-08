FROM hashicorp/terraform:1.9.8

WORKDIR /infra

COPY provider.tf variables.tf main.tf outputs.tf .terraform.lock.hcl ./
COPY README.md terraform.tfvars.example ./

ENTRYPOINT ["terraform"]
