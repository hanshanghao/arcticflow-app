#!/usr/bin/env python3
"""Build a self-contained, single-file preview of the app.

This inlines every CSS and JS dependency into one HTML file so you can
double-click it in ANY browser (including Safari) with NO server, NO python
and NO internet. Perfect for quick buyer previews.

Usage:
    python3 tools/make-standalone.py
    -> creates preview-standalone.html in the project root
"""
import os
import re

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), ".."))
APP = os.path.join(ROOT, "app.html")
OUT = os.path.join(ROOT, "preview-standalone.html")


def read(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return f.read()


def main():
    html = read("app.html")

    # Inline stylesheets
    def inline_css(match):
        rel = match.group(1)
        return "<style>\n" + read(rel) + "\n</style>"
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', inline_css, html)

    # Inline scripts (they live at the end of <body>)
    def inline_js(match):
        rel = match.group(1)
        return "<script>\n" + read(rel) + "\n</script>"
    html = re.sub(r'<script src="([^"]+)"></script>', inline_js, html)

    # The internal SVG favicon won't resolve on file:// in some browsers;
    # inline it as a data URI so the preview stands alone.
    import urllib.parse
    favicon = read("images/favicon.svg")
    data_uri = "data:image/svg+xml," + urllib.parse.quote(favicon)
    html = re.sub(
        r'<link rel="icon" type="image/svg\+xml" href="images/favicon.svg">',
        '<link rel="icon" type="image/svg+xml" href="' + data_uri + '">',
        html,
    )

    with open(OUT, "w", encoding="utf-8") as f:
        f.write(html)

    size = os.path.getsize(OUT)
    print("Built:", OUT, f"({size:,} bytes)")
    print("→ Double-click this file to preview the app in any browser, no server needed.")


if __name__ == "__main__":
    main()
