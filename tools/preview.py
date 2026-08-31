#!/usr/bin/env python3
"""One-click preview launcher for the full site.

Starts a local static server and opens the app in your default browser.
Works from double-clicking the companion `preview.command` on macOS, or:
    python3 tools/preview.py
"""
import os
import subprocess
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), ".."))
PORT = 8080
APP_URL = "http://localhost:8080/app.html"
SITE_URL = "http://localhost:8080/"


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def try_port(port):
    import socket
    s = socket.socket()
    try:
        s.bind(("", port))
        s.close()
        return port
    except OSError:
        return try_port(port + 1)


def main():
    os.chdir(ROOT)
    port = try_port(PORT)
    host = "127.0.0.1"
    base = f"http://{host}:{port}"
    app = f"{base}/app.html"

    server = ThreadingHTTPServer((host, port), Quiet)
    threading.Thread(target=server.serve_forever, daemon=True).start()

    print("Arctic Flow preview server running:")
    print(f"  Demo app   -> {app}")
    print(f"  Marketing  -> {base}/")
    print("Press Ctrl+C to stop.")

    webbrowser.open(app)
    try:
        while True:
            input()
    except (KeyboardInterrupt, EOFError):
        server.shutdown()


if __name__ == "__main__":
    main()
