#!/usr/bin/env bash
# Chạy bot cào + viết bài. Được gọi bởi crontab trên VPS.
# Bài viết được HẸN GIỜ publishedAt = 07:00 (giờ VN) nên chỉ hiện trên web đúng 7h,
# dù bot chạy xong lúc nào (miễn là trước 7h).
set -uo pipefail

APP_DIR="${APP_DIR:-/var/www/shop-xe-dien}"
LOG_DIR="$APP_DIR/logs"
mkdir -p "$LOG_DIR"
cd "$APP_DIR" || exit 1

# Cron chạy với PATH tối giản -> nạp nvm/node nếu có
export PATH="/usr/local/bin:/usr/bin:/bin:$PATH"
[ -s "$HOME/.nvm/nvm.sh" ] && . "$HOME/.nvm/nvm.sh"

# flock: không cho 2 lần chạy chồng lên nhau
exec 9>"$LOG_DIR/autonews.lock"
if ! flock -n 9; then
  echo "[$(date '+%F %T')] Bot đang chạy, bỏ qua lần này." >> "$LOG_DIR/autonews.log"
  exit 0
fi

echo "===== [$(date '+%F %T')] BẮT ĐẦU =====" >> "$LOG_DIR/autonews.log"
# timeout 80 phút: đảm bảo không bao giờ treo sang ngày hôm sau
timeout 80m npx tsx scripts/testRun.ts "$@" >> "$LOG_DIR/autonews.log" 2>&1
echo "===== [$(date '+%F %T')] KẾT THÚC (exit $?) =====" >> "$LOG_DIR/autonews.log"
