from flask import Flask, render_template, jsonify
from redis import Redis
import os

app = Flask(__name__)
redis_conn = Redis(host='redis', port=6379, decode_responses=True)

@app.route('/')
def dashboard():
    return render_template('dashboard.html')

@app.route('/api/status')
def status():
    try:
        queue_length = redis_conn.llen("downloader_queue")
        return jsonify({
            'status': 'healthy',
            'queue_length': queue_length,
            'redis_connected': True
        })
    except Exception as e:
        return jsonify({
            'status': 'error',
            'error': str(e),
            'redis_connected': False
        }), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)

