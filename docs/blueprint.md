# WhatsApp & Telegram Universal Downloader Bot Blueprint

This document contains the complete blueprint for the WhatsApp & Telegram Universal Downloader Bot project.

## Architecture Overview

The system consists of:

1. **WhatsApp Connector** (Node.js) - Handles WhatsApp messaging using Baileys
2. **API Server** (Fastify) - Receives download requests and manages the queue
3. **Worker Pool** (Python) - Processes downloads from various sources
4. **Redis Queue** - Manages job distribution
5. **Dashboard** (Flask) - Provides system monitoring

## Key Features

- Universal downloader supporting GitHub, YouTube, and direct links
- Size-based routing (WhatsApp for small files, Telegram for large files)
- Encrypted temporary files using age encryption
- Daily quota management per sender
- Hot-reloadable configuration
- Health monitoring and status reporting

## Quick Start

1. Copy `.env.example` to `.env` and fill in your credentials
2. Run `docker-compose up -d` to start all services
3. Scan the QR code when prompted to authenticate WhatsApp
4. Send a link to the bot to test functionality

## Configuration

Edit `config.yaml` to customize:
- File size thresholds
- Daily quotas
- Encryption settings
- Telegram/Drive upload preferences

For detailed setup instructions, see the individual documentation files in this directory.

