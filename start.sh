#!/bin/sh
set -e
PORT=${PORT:-8080}
sed -i "s/__PORT__/$PORT/g" /etc/nginx/conf.d/default.conf
nginx -g 'daemon off;'
