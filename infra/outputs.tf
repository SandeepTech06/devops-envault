output "instance_id" {
  description = "EC2 instance ID."
  value       = aws_instance.main.id
}

output "elastic_ip" {
  description = "Elastic IP attached to the EC2 instance."
  value       = aws_eip.main.public_ip
}

output "app_url" {
  description = "URL for the EnVault app running on port 3000."
  value       = "http://${aws_eip.main.public_ip}:3000"
}

output "ssh_command" {
  description = "SSH command; replace the key path with your private key file."
  value       = "ssh -i <path-to-private-key> ubuntu@${aws_eip.main.public_ip}"
}
