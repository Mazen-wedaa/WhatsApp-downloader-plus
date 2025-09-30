


import asyncio
import json
import os
from redis import Redis

from downloaders.github import download_github_repo
from downloaders.yt_dlp import download_yt_dlp
from downloaders.direct import download_direct
from uploaders.telethon_upl import upload_to_telegram
from crypto import encrypt_file
from quota import check_quota, update_quota

# Redis connection
redis_conn = Redis(host='redis', port=6379, decode_responses=True)

def process_job(job_data):
    """Processes a single download job."""
    sender = job_data.get('sender')
    url = job_data.get('url')

    if not check_quota(sender):
        print(f"Quota exceeded for {sender}")
        return

    print(f"Processing job for {sender}: {url}")

    # Determine downloader
    if "github.com" in url:
        filepath = download_github_repo(url)
    elif "youtube.com" in url or "youtu.be" in url: # Add other yt-dlp compatible domains
        filepath = download_yt_dlp(url)
    else:
        filepath = download_direct(url)

    if filepath:
        print(f"Downloaded to: {filepath}")

        # Encrypt if needed
        if os.path.getsize(filepath) > 50 * 1024 * 1024: # 50MB
            filepath = encrypt_file(filepath)
            print(f"Encrypted file: {filepath}")

        # Upload
        # Simplified: always upload to telegram for now
        upload_link = upload_to_telegram(filepath)
        print(f"Uploaded to: {upload_link}")

        # Update quota
        update_quota(sender, os.path.getsize(filepath))

        # Clean up
        os.remove(filepath)

async def worker_loop():
    """The main worker loop."""
    print("Worker started, waiting for jobs...")
    while True:
        try:
            # Pop job from Redis queue (blocking with timeout)
            job_data = redis_conn.brpop("downloader_queue", timeout=5)
            if job_data:
                _, job_json = job_data
                job = json.loads(job_json)
                process_job(job)
        except Exception as e:
            print(f"Error processing job: {e}")
        await asyncio.sleep(1)

if __name__ == "__main__":
    print("Starting worker...")
    asyncio.run(worker_loop())


