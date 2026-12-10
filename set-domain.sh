#!/bin/sh
# Run this once you have your own domain. Usage: sh set-domain.sh yourdomain.com
# It replaces the temporary GitHub address in canonical links, share image, sitemap and robots.txt.
[ -z "$1" ] && echo "Usage: sh set-domain.sh yourdomain.com" && exit 1
sed -i "s#uveshraza001\.github\.io/digivepar-site#$1#g; s#YOURDOMAIN\.com#$1#g" *.html sitemap.xml robots.txt
echo "Done: https://$1"
