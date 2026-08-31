#!/usr/bin/env python3
"""Build a clean, upload-ready distribution ZIP for Payhip.

Creates `dist/arcticflow-dist/` containing only the files a buyer needs,
then produces `dist/arcticflow-payhip.zip` (the file you upload to Payhip).

License tiers:
 - "both"     ships the full dual-tier LICENSE (default)
 - "standard" ships a LICENSE trimmed to the Standard tier
 - "extended" ships a LICENSE trimmed to the Extended tier

Usage:
    python3 tools/build-dist.py
    python3 tools/build-dist.py --license standard
    python3 tools/build-dist.py --license extended
"""
import argparse
import os
import shutil
import sys
import zipfile

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), ".."))
DIST = os.path.join(ROOT, "dist")
OUT_DIR = os.path.join(DIST, "arcticflow-dist")

# Files/folders to include, relative to ROOT
INCLUDE = [
    "index.html",
    "app.html",
    "preview-standalone.html",
    "preview.command",
    "privacy.html",
    "terms.html",
    "404.html",
    "css",
    "js",
    "images",
    "tools",
    "docs",
    "README.md",
    "LICENSE",    "robots.txt",
    "sitemap.xml",
    "site.webmanifest",
    "_headers",
    ".nojekyll",
]

EXCLUDE_NAMES = {".DS_Store", "Thumbs.db", "*.log", "node_modules", ".git"}

# ---------------------------------------------------------------------------
# Single-tier LICENSE templates. Keep these in sync with the root LICENSE.
# ---------------------------------------------------------------------------

STANDARD_LICENSE = """PRODUCT END USER LICENSE AGREEMENT

Arctic Flow — White-Label Website & App Template (STANDARD EDITION)

Copyright (c) 2026 Arctic Flow Inc. All rights reserved.

IMPORTANT — READ THIS AGREEMENT BEFORE PURCHASING OR USING THE PRODUCT.
BY PURCHASING, DOWNLOADING OR USING THE PRODUCT YOU AGREE TO BE BOUND BY
THE TERMS BELOW. IF YOU DO NOT AGREE, DO NOT USE THE PRODUCT.

1. Grant of License
   The Standard license grants you a non-exclusive, non-transferable,
   worldwide license to install and use the Product for (a) your own
   business, OR (b) a single (1) end client you build for.

2. What you may do
   - You may rebrand the Product (names, logos, colors, domain) for your own
     business or for that single end client.
   - You may deploy the Product to any static hosting provider.
   - You may modify the Product for authorized deployments.

3. What you may NOT do
   - You may NOT resell, sublicense, redistribute, or offer the Product
     (modified or unmodified) as a template, theme, or ready-made product to
     third parties or the general public, or on any marketplace.
   - You may NOT sell "copies" of the site itself; you may only sell the
     finished single-client deliverable described above.
   - You may NOT claim authorship or ownership of the underlying code.
   - You may NOT remove or alter any copyright, trademark or attribution
     notices contained in the Product.

4. Ownership
   The Product and all intellectual property rights in it remain the sole
   property of the Licensor. This Agreement does not transfer ownership.

5. No Warranty
   The Product is provided "AS IS" and "AS AVAILABLE" without warranty of any
   kind, express or implied, including but not limited to warranties of
   merchantability, fitness for a particular purpose, or non-infringement.

6. Limitation of Liability
   To the maximum extent permitted by law, the Licensor shall not be liable for
   any indirect, incidental, special, consequential or punitive damages, or any
   loss of profits, revenue, data or business opportunities arising from or
   related to the use of the Product.

7. Termination
   This license terminates automatically if you breach any term. On termination
   you must destroy all copies of the Product.

8. Governing Law
   This Agreement is governed by the laws of the applicable jurisdiction
   without regard to conflict-of-law provisions.
"""

EXTENDED_LICENSE = """PRODUCT END USER LICENSE AGREEMENT

Arctic Flow — White-Label Website & App Template (EXTENDED EDITION)

Copyright (c) 2026 Arctic Flow Inc. All rights reserved.

IMPORTANT — READ THIS AGREEMENT BEFORE PURCHASING OR USING THE PRODUCT.
BY PURCHASING, DOWNLOADING OR USING THE PRODUCT YOU AGREE TO BE BOUND BY
THE TERMS BELOW. IF YOU DO NOT AGREE, DO NOT USE THE PRODUCT.

1. Grant of License
   The Extended license grants you a non-exclusive, non-transferable,
   worldwide license to install and use the Product for your own business AND
   for an unlimited number of your own end clients (agency / white-label use).

2. What you may do
   - You may rebrand the Product (names, logos, colors, domain) for authorized
     deployments under this license.
   - You may deploy the Product to any static hosting provider.
   - You may modify the Product for authorized deployments.
   - You may build and sell finished deliverables for an unlimited number of
     your own clients using the Product.

3. What you may NOT do
   - You may NOT resell, sublicense, redistribute, or offer the Product
     (modified or unmodified) as a template, theme, or ready-made product to
     third parties or the general public, or on any marketplace.
   - You may NOT sell "copies" of the site itself; you may only sell finished
     client deliverables built from it and your own services.
   - You may NOT claim authorship or ownership of the underlying code.
   - You may NOT remove or alter any copyright, trademark or attribution
     notices contained in the Product.
   - You may NOT sublicense the Product to other developers to resell.

4. Ownership
   The Product and all intellectual property rights in it remain the sole
   property of the Licensor. This Agreement does not transfer ownership.

5. No Warranty
   The Product is provided "AS IS" and "AS AVAILABLE" without warranty of any
   kind, express or implied, including but not limited to warranties of
   merchantability, fitness for a particular purpose, or non-infringement.

6. Limitation of Liability
   To the maximum extent permitted by law, the Licensor shall not be liable for
   any indirect, incidental, special, consequential or punitive damages, or any
   loss of profits, revenue, data or business opportunities arising from or
   related to the use of the Product.

7. Termination
   This license terminates automatically if you breach any term. On termination
   you must destroy all copies of the Product.

8. Governing Law
   This Agreement is governed by the laws of the applicable jurisdiction
   without regard to conflict-of-law provisions.
"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--license",
        choices=["both", "standard", "extended"],
        default="both",
        help="which license tier to ship in the build (default: both)",
    )
    parser.add_argument(
        "--no-standalone",
        action="store_true",
        help="skip regenerating preview-standalone.html",
    )
    args = parser.parse_args()

    if not args.no_standalone:
        # Regenerate the single-file preview from the current source so it
        # always matches this build (inline CSS/JS).
        import subprocess
        subprocess.run([sys.executable, os.path.join("tools", "make-standalone.py")], cwd=ROOT, check=True)

    if os.path.exists(DIST):
        shutil.rmtree(DIST)
    os.makedirs(OUT_DIR, exist_ok=True)

    for item in INCLUDE:
        src = os.path.join(ROOT, item)
        dst = os.path.join(OUT_DIR, item)
        if os.path.isdir(src):
            shutil.copytree(src, dst, ignore=shutil.ignore_patterns(*EXCLUDE_NAMES))
        elif os.path.isfile(src):
            shutil.copy2(src, dst)

    # Replace the LICENSE with the selected tier.
    if args.license == "standard":
        with open(os.path.join(OUT_DIR, "LICENSE"), "w") as f:
            f.write(STANDARD_LICENSE)
    elif args.license == "extended":
        with open(os.path.join(OUT_DIR, "LICENSE"), "w") as f:
            f.write(EXTENDED_LICENSE)

    zip_path = os.path.join(DIST, "arcticflow-payhip.zip")
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for base, _dirs, files in os.walk(OUT_DIR):
            for f in files:
                full = os.path.join(base, f)
                rel = os.path.relpath(full, OUT_DIR)
                zf.write(full, os.path.join("arcticflow", rel))

    size = os.path.getsize(zip_path)
    print("Built:", zip_path, f"({size:,} bytes)", f"[license={args.license}]")
    print("Unpacked:", OUT_DIR)


if __name__ == "__main__":
    main()
