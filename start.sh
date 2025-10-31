#!/bin/bash

# User credentials - non-sensitive defaults
export CLIENT_LOGIN_EMAIL="${CLIENT_LOGIN_EMAIL:-daviemericko@gmail.com}"
export CLIENT_USER_NAME="${CLIENT_USER_NAME:-Davi Emerick}"
export CLIENT_COMPANY_NAME="${CLIENT_COMPANY_NAME:-Sua Empresa}"
export CLIENT_PLAN_TYPE="${CLIENT_PLAN_TYPE:-pro}"

# Sensitive credentials are loaded from Replit Secrets:
# - CLIENT_LOGIN_PASSWORD_HASH (optional, has fallback)
# - JWT_SECRET (optional, has fallback)
# - SESSION_SECRET (optional, has fallback)

# Session secret with fallback
export SESSION_SECRET="${SESSION_SECRET:-default-dev-secret-change-in-production}"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install --legacy-peer-deps
fi

# Start the integrated server (includes Vite middleware + Express backend)
echo "Starting integrated server (Express + Vite) on port 5000..."
echo "User configured: $CLIENT_LOGIN_EMAIL"
PORT=5000 NODE_ENV=development npx tsx server_whatsapp/index.ts
