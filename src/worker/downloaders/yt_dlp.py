import yt_dlp
import os

def download_yt_dlp(url):
    ydl_opts = {
        'format': 'best',
        'outtmpl': './data/temp/%(title)s.%(ext)s',
        'noplaylist': True,
    }
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info_dict = ydl.extract_info(url, download=True)
        filepath = ydl.prepare_filename(info_dict)
    return filepath


