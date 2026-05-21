#!/bin/sh
# Stelle sicher dass /data für appuser schreibbar ist (Volume startet als root)
mkdir -p /data && chown appuser:appuser /data
# Wechsel zu non-root User
exec su -s /bin/sh appuser -c 'exec gunicorn --bind 0.0.0.0:5000 --workers 2 --timeout 30 app:app'
