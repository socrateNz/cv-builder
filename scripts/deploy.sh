#!/bin/bash

# CV Builder Deployment Script
set -e

echo "🚀 Starting CV Builder deployment..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create necessary directories
mkdir -p ssl
mkdir -p data/redis

# Generate self-signed SSL certificate if not exists
if [ ! -f ssl/cert.pem ]; then
    echo "🔐 Generating self-signed SSL certificate..."
    openssl req -x509 -newkey rsa:4096 -keyout ssl/key.pem -out ssl/cert.pem -days 365 -nodes \
        -subj "/C=CM/ST=Centre/L=Yaounde/O=CV Builder/CN=localhost"
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from .env.example..."
    cp .env.example .env
    echo "📝 Please edit .env file with your configuration before running again."
    exit 1
fi

# Build and start services
echo "🏗️  Building Docker images..."
docker-compose build --no-cache

echo "🚀 Starting services..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 30

# Check if services are running
if docker-compose ps | grep -q "Up"; then
    echo "✅ CV Builder deployed successfully!"
    echo "🌐 Application is available at: https://localhost"
    echo "📊 Admin panel: https://localhost/admin"
    echo ""
    echo "📋 Service status:"
    docker-compose ps
else
    echo "❌ Deployment failed. Check logs:"
    docker-compose logs
    exit 1
fi
