import aiohttp
import asyncio
import os

async def download_direct_async(url):
    file_name = url.split("/")[-1]
    file_path = f"./data/temp/{file_name}"
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            response.raise_for_status()
            with open(file_path, "wb") as f:
                while True:
                    chunk = await response.content.read(4 * 1024 * 1024)  # 4MB chunks
                    if not chunk:
                        break
                    f.write(chunk)
    return file_path

def download_direct(url):
    return asyncio.run(download_direct_async(url))


