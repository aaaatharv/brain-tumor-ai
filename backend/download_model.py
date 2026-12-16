"""Fetch the trained model from Google Drive (diagram: 'Load Model from Google Drive').

Usage:  python download_model.py <drive-share-url-or-file-id> [<class_names.json url/id>]
Share the file in Drive as 'Anyone with the link'.
"""
import os
import sys

import gdown

dest = os.path.join(os.path.dirname(os.path.abspath(__file__)), "models")
os.makedirs(dest, exist_ok=True)

if len(sys.argv) < 2:
    sys.exit(__doc__)


def fetch(src, name):
    url = src if src.startswith("http") else f"https://drive.google.com/uc?id={src}"
    gdown.download(url, os.path.join(dest, name), quiet=False, fuzzy=True)


fetch(sys.argv[1], "brain_tumor_effnetb1.keras")
if len(sys.argv) > 2:
    fetch(sys.argv[2], "class_names.json")
