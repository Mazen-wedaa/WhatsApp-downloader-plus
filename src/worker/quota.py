import sqlite3
import os
from datetime import datetime

DB_PATH = "./data/db/quota.sqlite"
DAILY_QUOTA_GB = 5 # From config

def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS quotas (
            sender TEXT PRIMARY KEY,
            used_today_bytes INTEGER,
            last_reset_date TEXT
        )
    """)
    conn.commit()
    conn.close()

def check_quota(sender):
    init_db()
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    today = datetime.now().strftime("%Y-%m-%d")

    cursor.execute("SELECT used_today_bytes, last_reset_date FROM quotas WHERE sender = ?", (sender,))
    result = cursor.fetchone()

    if result:
        used_today_bytes, last_reset_date = result
        if last_reset_date != today:
            used_today_bytes = 0 # Reset for new day
            cursor.execute("UPDATE quotas SET used_today_bytes = ?, last_reset_date = ? WHERE sender = ?", (used_today_bytes, today, sender))
            conn.commit()
    else:
        used_today_bytes = 0
        cursor.execute("INSERT INTO quotas (sender, used_today_bytes, last_reset_date) VALUES (?, ?, ?)", (sender, used_today_bytes, today))
        conn.commit()

    conn.close()
    return used_today_bytes < DAILY_QUOTA_GB * 1024 * 1024 * 1024

def update_quota(sender, bytes_used):
    init_db()
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    today = datetime.now().strftime("%Y-%m-%d")

    cursor.execute("SELECT used_today_bytes, last_reset_date FROM quotas WHERE sender = ?", (sender,))
    result = cursor.fetchone()

    if result and result[1] == today:
        new_used_bytes = result[0] + bytes_used
        cursor.execute("UPDATE quotas SET used_today_bytes = ? WHERE sender = ?", (new_used_bytes, sender))
    else:
        # Should ideally not happen if check_quota is called first, but for safety
        cursor.execute("INSERT OR REPLACE INTO quotas (sender, used_today_bytes, last_reset_date) VALUES (?, ?, ?)", (sender, bytes_used, today))
    conn.commit()
    conn.close()


