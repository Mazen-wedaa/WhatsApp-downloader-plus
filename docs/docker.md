# Docker Setup Guide

## Prerequisites

- Docker and Docker Compose installed
- Environment variables configured in `.env` file

## Quick Start

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd wa-tg-universal-dl
   ```

2. Copy and configure environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your actual credentials
   ```

3. Start the services:
   ```bash
   docker-compose up -d
   ```

4. Check logs:
   ```bash
   docker-compose logs -f
   ```

5. Scan QR code for WhatsApp authentication when prompted

## Services

- **redis**: Redis server for job queue
- **api**: Fastify API server (port 3000)
- **worker**: Python workers (2 instances by default)

## Scaling Workers

To scale the number of worker instances:
```bash
docker-compose up -d --scale worker=4
```

## Stopping Services

```bash
docker-compose down
```

## Troubleshooting

- Check logs: `docker-compose logs <service-name>`
- Restart specific service: `docker-compose restart <service-name>`
- Rebuild after code changes: `docker-compose up -d --build`

