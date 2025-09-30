import asyncio
from telethon.sync import TelegramClient
from telethon.tl.types import DocumentAttributeFilename
import os

# These should ideally come from config or environment variables
API_ID = os.environ.get("TELEGRAM_API_ID")
API_HASH = os.environ.get("TELEGRAM_API_HASH")
SESSION_FILE = ".telethon.session"
TARGET_CHAT = "me" # Can be a username, chat ID, or "me" for saved messages

async def upload_to_telegram_async(file_path):
    client = TelegramClient(SESSION_FILE, API_ID, API_HASH)
    await client.start()

    print(f"Uploading {file_path} to Telegram...")
    try:
        # Upload the file
        message = await client.send_file(
            TARGET_CHAT,
            file_path,
            attributes=[DocumentAttributeFilename(file_path.split("/")[-1])]
        )
        print(f"File uploaded. Message ID: {message.id}")
        # Construct a link to the message (this is a simplified example)
        # Real links are more complex and often require channel/group context
        return f"https://t.me/c/{message.peer_id.channel_id}/{message.id}"
    except Exception as e:
        print(f"Error uploading to Telegram: {e}")
        return None
    finally:
        await client.disconnect()

def upload_to_telegram(file_path):
    return asyncio.run(upload_to_telegram_async(file_path))


