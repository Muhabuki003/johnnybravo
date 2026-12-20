#!/usr/bin/env bash
# Build the Astro+Tina site and deploy.
# LIVE target = Cloudflare Pages project `johnnybravo` (johnnybravo.pages.dev);
# the custom domain will be attached to that same Pages project later.
# The Worker `johnnybravo-tina` (Tina visual-editing island) is kept in sync
# but its failure must not fail a publish.
# Used by the BookiStudios portal publish endpoint and by hand.
set -euo pipefail
cd /root/jb-tina
set -a
. ./.env
set +a
export DEPLOY_ADAPTER=cloudflare
export SITE_URL="https://johnnybravo.pages.dev"
export CLOUDFLARE_EMAIL=adrienmuhabukibusiness@gmail.com
export CLOUDFLARE_API_KEY="$(tr -d '\n' < /root/.cf_global_key)"
export CLOUDFLARE_ACCOUNT_ID="a9c77b1cff6d48f28930ed068bbba95e"

# Build needs deps in node_modules; reinstall quietly if a disk sweep removed them.
if [ ! -x ./node_modules/.bin/tinacms ] || [ ! -x ./node_modules/.bin/astro ]; then
  echo "node_modules missing - reinstalling" >> /tmp/jb-build.log
  pnpm install --frozen-lockfile --prefer-offline >> /tmp/jb-build.log 2>&1 || {
    echo "ERROR: node_modules missing and pnpm install failed"; exit 1; }
fi

# --local reads src/content/** directly (SSG content is baked at build time);
# --content=local still queried Tina Cloud and ignored edits on disk.
pnpm exec tinacms build --local --skip-cloud-checks -c "astro build" > /tmp/jb-build.log 2>&1
WR=./node_modules/.bin/wrangler
[ -x "$WR" ] || WR=/root/.hermes/node/bin/wrangler
# Live site: Pages project johnnybravo, production branch main -> johnnybravo.pages.dev
"$WR" pages deploy dist/client --project-name johnnybravo --branch main --commit-dirty=true > /tmp/jb-pages-deploy.log 2>&1
# Secondary: Worker keeps the Tina on-demand island route; never block the live publish on it
"$WR" deploy > /tmp/jb-deploy.log 2>&1 || echo "warn: worker deploy failed (pages publish is live)"
echo "deployed $(date -u +%FT%TZ)"
