#!/bin/bash
# One-click preview launcher (macOS).
# Double-click this file to start the server and open the app in your browser.
cd "$(dirname "$0")"
exec python3 tools/preview.py
