#!/bin/bash
# Quick deployment script for DigitalOcean Droplet
# Usage: ./deploy.sh

echo "🚀 Starting deployment..."

# Pull latest changes (if using git)
# git pull origin main

# Install/update dependencies
echo "📦 Installing dependencies..."
npm install --production

# Create logs directory if it doesn't exist
mkdir -p logs

# Restart the application with PM2
echo "🔄 Restarting application..."
pm2 restart chrome-extension-api || pm2 start ecosystem.config.js --env production

# Show status
echo "✅ Deployment complete!"
pm2 status

