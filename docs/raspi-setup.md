# Raspberry Pi Setup Guide

## Prerequisites

- Raspberry Pi 4+ with at least 2GB RAM
- Ubuntu 22.04 or Raspberry Pi OS
- Docker and Docker Compose installed

## Installation Steps

1. **Update system:**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Install Docker:**
   ```bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sudo sh get-docker.sh
   sudo usermod -aG docker $USER
   ```

3. **Install Docker Compose:**
   ```bash
   sudo apt install docker-compose-plugin
   ```

4. **Clone and setup project:**
   ```bash
   git clone <repository-url>
   cd wa-tg-universal-dl
   cp .env.example .env
   # Edit .env with your credentials
   ```

5. **Build ARM64 binaries (optional):**
   ```bash
   ./scripts/build-arm64.sh
   ```

6. **Start services:**
   ```bash
   docker-compose up -d
   ```

## Performance Optimization

- **Memory**: Ensure at least 2GB RAM available
- **Storage**: Use fast SD card (Class 10 or better)
- **Swap**: Configure swap file if needed:
  ```bash
  sudo dphys-swapfile swapoff
  sudo nano /etc/dphys-swapfile  # Set CONF_SWAPSIZE=1024
  sudo dphys-swapfile setup
  sudo dphys-swapfile swapon
  ```

## Monitoring

- Check system resources: `htop`
- Monitor Docker: `docker stats`
- View logs: `docker-compose logs -f`

## Troubleshooting

- **Out of memory**: Reduce worker count or increase swap
- **Slow downloads**: Check network connection and disk speed
- **Build failures**: Use pre-built ARM64 binaries from the build script

