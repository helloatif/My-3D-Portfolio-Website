#!/bin/bash

echo "🚀 Starting Portfolio Kubernetes Setup..."

# Ensure Minikube is running
minikube status | grep -q "Running" || minikube start --driver=docker

# Build the Docker image
echo "📦 Building Docker image..."
docker build -t portfolio-website:v2 .

# Load image into Minikube
echo "🔄 Loading image into Minikube..."
minikube image load portfolio-website:v2

# Apply Kubernetes Manifests
echo "☸️ Applying Kubernetes manifests..."
kubectl apply -f k8s/

# Start the Minikube service
echo "🌐 Launching website service..."
minikube service portfolio-service
