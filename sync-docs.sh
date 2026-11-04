#!/bin/sh
# Copy the built slides and their shared assets into the GitHub Pages site in docs/.
# Run after: python3 html/build.py
set -e
cd "$(dirname "$0")"
mkdir -p docs/slides
cp html/_build/*.html docs/slides/
cp html/fig.css html/arrows.js docs/
