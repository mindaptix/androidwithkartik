#!/usr/bin/env bash
# Deploy AndroidWithKartik.com to the Mindaptix server.
#
#   ./deploy.sh
#
# Uploads this folder (without node_modules, .next, backups or .env files),
# installs packages if package-lock.json changed, builds on the server and
# restarts the PM2 app. A Cloudflare Tunnel on the server already routes
# androidwithkartik.com and www to 127.0.0.1:$PORT, so nothing else changes.
# Server details live in .deploy.env (git-ignored), e.g.  SERVER=user@host
# Needs SSH key access to the server — no sudo, no passwords.
set -euo pipefail

cd "$(dirname "$0")"
[ -f .deploy.env ] && source ./.deploy.env
SERVER="${SERVER:?Set SERVER=user@host in .deploy.env}"
APP_DIR="${APP_DIR:-Mindaptix Internal Projects/androidwithkartik}" # relative to the server's $HOME
PM2_NAME="${PM2_NAME:-androidwithkartik}"
PORT="${PORT:-3005}"
SITE_URL="${SITE_URL:-https://androidwithkartik.com}"

echo "==> Type-checking locally"
npx tsc --noEmit

echo "==> Uploading to $SERVER:~/$APP_DIR"
COPYFILE_DISABLE=1 tar -czf - \
  --exclude ./node_modules --exclude ./.next --exclude ./.git \
  --exclude ./.backup --exclude ./.claude --exclude ./.env --exclude ./.env.local \
  --exclude .DS_Store --exclude ./tsconfig.tsbuildinfo \
  . | ssh "$SERVER" "rm -rf \"\$HOME/$APP_DIR.incoming\" && mkdir -p \"\$HOME/$APP_DIR.incoming\" && tar -xzf - -C \"\$HOME/$APP_DIR.incoming\" 2>/dev/null"

echo "==> Building and restarting on the server"
# ssh joins its arguments into one command line, so quote them for the remote shell.
ssh "$SERVER" "bash -s -- $(printf '%q ' "$APP_DIR" "$PM2_NAME" "$PORT")" <<'REMOTE'
set -euo pipefail
APP="$HOME/$1"; NAME="$2"; PORT="$3"
source "$HOME/.nvm/nvm.sh" >/dev/null
mkdir -p "$APP"

old_lock=$(sha256sum "$APP/package-lock.json" 2>/dev/null | cut -d' ' -f1 || true)
rsync -a --delete \
  --exclude node_modules --exclude .next --exclude '.env' --exclude '.env.local' --exclude '.env.production' \
  "$APP.incoming/" "$APP/"
rm -rf "$APP.incoming"
cd "$APP"
new_lock=$(sha256sum package-lock.json | cut -d' ' -f1)

if [ ! -d node_modules ] || [ "$old_lock" != "$new_lock" ]; then
  echo "    installing packages"
  npm ci --no-audit --no-fund --loglevel=error
fi

echo "    building"
npx next build > "$HOME/$NAME-build.log" 2>&1 || { tail -40 "$HOME/$NAME-build.log"; exit 1; }

if pm2 describe "$NAME" >/dev/null 2>&1; then
  pm2 restart "$NAME" --update-env >/dev/null
else
  pm2 start npm --name "$NAME" -- start -- -p "$PORT" -H 127.0.0.1 >/dev/null
fi
pm2 save >/dev/null

for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w "%{http_code}" "http://127.0.0.1:$PORT/" || true)
  [ "$code" = "200" ] && break
  sleep 1
done
echo "    server check: $code"
[ "$code" = "200" ]
REMOTE

echo "==> Checking $SITE_URL"
code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 20 "$SITE_URL/" || true)
echo "    live: $code"
[ "$code" = "200" ] && echo "==> Deployed ✔"
