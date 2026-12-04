#!/bin/sh
# Usage: sh set-domain.sh yourdomain.com
[ -z "$1" ] && echo "Usage: sh set-domain.sh yourdomain.com" && exit 1
sed -i "s/YOURDOMAIN\.com/$1/g" *.html sitemap.xml robots.txt
echo "Done: https://$1"
