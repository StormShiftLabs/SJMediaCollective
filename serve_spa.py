#!/usr/bin/env python3
"""
Simple HTTP server for Single Page Applications (SPA)
Handles client-side routing by serving index.html for all routes
"""
import http.server
import socketserver
import os
import urllib.parse

class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def do_GET(self):
        # Parse the URL
        parsed_path = urllib.parse.urlparse(self.path)
        
        # Check if it's a file that exists
        file_path = os.path.join(os.getcwd(), parsed_path.path.lstrip('/'))
        
        # If the file exists and it's not a directory, serve it normally
        if os.path.isfile(file_path) and not parsed_path.path.endswith('/'):
            super().do_GET()
            return
        
        # For all other requests (including client-side routes), serve index.html
        self.path = '/index.html'
        super().do_GET()

def serve_spa(port=8000, directory=None):
    """Serve a Single Page Application"""
    if directory:
        os.chdir(directory)
    
    with socketserver.TCPServer(("", port), SPAHandler) as httpd:
        print(f"🚀 Serving SPA at http://localhost:{port}")
        print(f"📁 Directory: {os.getcwd()}")
        print("🔄 Client-side routing enabled - all routes will serve index.html")
        print("⏹️  Press Ctrl+C to stop")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n👋 Server stopped")

if __name__ == "__main__":
    import sys
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    directory = sys.argv[2] if len(sys.argv) > 2 else None
    serve_spa(port, directory)
