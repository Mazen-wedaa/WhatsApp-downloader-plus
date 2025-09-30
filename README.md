# WhatsApp & Telegram Universal Downloader Bot

A QR-once WhatsApp client that listens for links, sends them to an API, and processes them through a Redis queue with Python workers. The bot can download from various sources like GitHub, YouTube, and direct links. It features a size-based routing system, temporary file encryption, daily health pings, hot-reloadable configuration, and per-sender daily quotas.

## Features

- **Universal Downloader**: Supports GitHub repositories, video platforms (via yt-dlp), and direct file downloads.
- **Size-based Routing**: Sends smaller files via WhatsApp and larger files through Telegram or Google Drive.
- **Secure**: Encrypts temporary files and operates on a zero-trust model with an allowlist.
- **Efficient**: Uses a Redis queue and asynchronous Python workers for concurrent processing.
- **Hot-Reload**: Configuration and quotas can be updated without downtime.
- **Resource-friendly**: Designed to run on low-power devices like Raspberry Pi.

## Getting Started

Follow the instructions in `docs/raspi-setup.md` or `docs/docker.md` to get the bot up and running.

## Usage

Simply send a link to the WhatsApp bot, and it will handle the download and delivery process.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.


