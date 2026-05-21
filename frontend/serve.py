#!/usr/bin/env python3
"""
Premium Gift Portfolio - Frontend Server
Serves on port 8001 to avoid conflicts
"""

import http.server
import socketserver
import os
from pathlib import Path

PORT = 8001
FRONTEND_DIR = Path(__file__).parent

class CORSRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()
    
    def do_GET(self):
        # Serve index.html for root path
        if self.path == '/':
            self.path = '/index.html'
        return super().do_GET()
    
    def log_message(self, format, *args):
        print(f"[{self.log_date_time_string()}] {format % args}")

def run_server():
    os.chdir(FRONTEND_DIR)
    
    handler = CORSRequestHandler
    httpd = socketserver.TCPServer(("", PORT), handler)
    
    print("=" * 60)
    print("🎁 PREMIUM GIFT PORTFOLIO - FRONTEND SERVER")
    print("=" * 60)
    print(f"\n✨ Server running on: http://localhost:{PORT}")
    print(f"\n📍 Backend API: http://localhost:5000")
    print(f"\n💝 Open your browser to: http://localhost:{PORT}")
    print("\n⌨️  Press Ctrl+C to stop the server\n")
    print("=" * 60)
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\n👋 Server stopped gracefully")
        httpd.server_close()

if __name__ == '__main__':
    run_server()
