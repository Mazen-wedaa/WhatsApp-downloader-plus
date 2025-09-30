# Deployment Guide

## Quick Start

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd wa-tg-universal-dl
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your actual credentials:
   # - GITHUB_TOKEN: Your GitHub personal access token
   # - TELEGRAM_API_ID: From https://my.telegram.org
   # - TELEGRAM_API_HASH: From https://my.telegram.org
   # - AGE_SECRET_KEY: Generate with `age-keygen`
   ```

3. **Start with Docker:**
   ```bash
   docker-compose up -d
   ```

4. **Authenticate WhatsApp:**
   - Check logs: `docker-compose logs api`
   - Scan the QR code with WhatsApp
   - Update allowlist in `config.yaml` with your WhatsApp number

## Configuration

### WhatsApp Setup
- Add your WhatsApp number to the allowlist in `config.yaml`
- Format: `"1234567890@c.us"` (replace with your number)

### Telegram Setup
- Get API credentials from https://my.telegram.org
- Add them to your `.env` file
- The bot will upload large files to your "Saved Messages"

### File Size Limits
- Files ≤ 100MB: Sent via WhatsApp
- Files > 100MB: Uploaded to Telegram
- Files > 50MB: Encrypted with age before upload

## Supported URLs

- **GitHub**: Repositories, files, releases
- **YouTube**: Videos and playlists (via yt-dlp)
- **Direct links**: Any downloadable file

## Monitoring

- Dashboard: http://localhost:5000 (if running dashboard)
- API health: http://localhost:3000/health
- Logs: `docker-compose logs -f`

## Troubleshooting

### Common Issues

1. **WhatsApp won't connect:**
   - Delete `data/secrets/baileys_auth` and restart
   - Scan QR code again

2. **Downloads fail:**
   - Check internet connection
   - Verify URL is accessible
   - Check worker logs: `docker-compose logs worker`

3. **Out of storage:**
   - Clean temp files: `rm -rf data/temp/*`
   - Increase disk space or reduce quotas

### Scaling

- Increase workers: `docker-compose up -d --scale worker=4`
- Adjust quotas in `config.yaml`
- Monitor with `docker stats`

## Security Notes

- Keep `.env` file secure and never commit it
- Use strong age encryption keys
- Regularly clean temporary files
- Monitor quota usage to prevent abuse

