#!/bin/bash
# Deploy-Skript: lokales lernportal → Proxmox-Server
# Verwendung: ./deploy.sh

SERVER="root@192.168.12.138"
REMOTE_PATH="/opt/lernportal/"

rsync -avz --delete \
  --exclude='.env' \
  --exclude='.DS_Store' \
  --exclude='*.swp' \
  --exclude='deploy.sh' \
  /Users/marcusmathy/Desktop/lernportal/ \
  "$SERVER:$REMOTE_PATH"
