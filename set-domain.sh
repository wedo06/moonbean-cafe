#!/bin/sh
# usage: ./set-domain.sh yourcafe.com   -> swaps the placeholder domain in meta tags, robots and sitemap
[ -z "$1" ] && { echo "usage: ./set-domain.sh yourcafe.com"; exit 1; }
cd "$(dirname "$0")" || exit 1
for f in index.html robots.txt sitemap.xml; do sed -i.bak "s#moonbean\.example#$1#g" "$f" && rm -f "$f.bak"; done
echo "done: https://$1/"
