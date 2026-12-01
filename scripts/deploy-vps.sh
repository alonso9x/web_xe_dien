#!/usr/bin/env bash
# Deploy an toàn lên VPS: GIỮ NGUYÊN bài viết (public/newsData.json) và ảnh bài viết.
# Chạy trên VPS:  bash /var/www/shop-xe-dien/scripts/deploy-vps.sh
set -euo pipefail

APP_DIR="/var/www/shop-xe-dien"
BK="/root/backup-xedien-$(date +%Y%m%d-%H%M%S)"
cd "$APP_DIR"

echo "==> 1. Sao lưu bài viết, ảnh và crontab vào $BK"
mkdir -p "$BK"
cp -a public/newsData.json "$BK/newsData.json"
[ -d public/images/news ] && tar -czf "$BK/images-news.tgz" public/images/news
crontab -l > "$BK/crontab.bak" 2>/dev/null || true
NEWS_SUM_BEFORE=$(sha256sum public/newsData.json | cut -d' ' -f1)
NEWS_COUNT=$(node -e 'const d=require("./public/newsData.json");console.log(Array.isArray(d)?d.length:1)')
echo "    Số bài hiện có: $NEWS_COUNT"

echo "==> 2. Lấy code mới (chỉ fast-forward, không ghi đè thay đổi trên server)"
git fetch origin main
git merge --ff-only origin/main

echo "==> 3. Khôi phục đúng file bài viết đã sao lưu (phòng trường hợp bị đụng)"
cp -a "$BK/newsData.json" public/newsData.json
[ "$(sha256sum public/newsData.json | cut -d' ' -f1)" = "$NEWS_SUM_BEFORE" ] && echo "    newsData.json giữ nguyên ✔"

echo "==> 4. Cài thư viện & build"
npm install --no-audit --no-fund
npm run build

echo "==> 5. Khởi động lại web"
if command -v pm2 >/dev/null 2>&1; then
  PM2_NAME=$(pm2 jlist | node -e '
    let s="";process.stdin.on("data",c=>s+=c).on("end",()=>{
      const l=JSON.parse(s).filter(p=>(p.pm2_env.pm_cwd||"").startsWith(process.argv[1]) && !/testRun|autonews/i.test(p.name+" "+(p.pm2_env.pm_exec_path||"")+" "+(p.pm2_env.args||[]).join(" ")));
      console.log(l.map(p=>p.name).join(" "));
    });' "$APP_DIR")
  if [ -n "$PM2_NAME" ]; then
    for n in $PM2_NAME; do pm2 restart "$n" --update-env; done
    pm2 save >/dev/null || true
  else
    echo "    !! Không tìm thấy tiến trình pm2 của web, hãy khởi động lại thủ công." ; pm2 list
  fi
else
  echo "    !! Không có pm2, hãy khởi động lại web thủ công (systemctl ...)."
fi

echo "==> 6. Cài lịch bot: chạy 05:30, bài tự lên 07:00 (giờ VN)"
chmod +x scripts/run-autonews.sh
mkdir -p logs
echo "    Múi giờ server: $(timedatectl show -p Timezone --value 2>/dev/null || date +%Z)"
if crontab -l 2>/dev/null | grep -E 'testRun|autonews|run-autonews' >/dev/null; then
  echo "    Gỡ lịch bot cũ:"; crontab -l | grep -E 'testRun|autonews|run-autonews' | sed 's/^/      - /'
fi
TZNAME=$(timedatectl show -p Timezone --value 2>/dev/null || echo "")
if [ "$TZNAME" = "Asia/Ho_Chi_Minh" ] || [ "$TZNAME" = "Asia/Bangkok" ] || [ "$(date +%z)" = "+0700" ]; then
  CRON_LINE="30 5 * * * $APP_DIR/scripts/run-autonews.sh"
else
  CRON_LINE="30 22 * * * $APP_DIR/scripts/run-autonews.sh"   # server không ở UTC+7: 22:30 UTC = 05:30 VN
fi
{ crontab -l 2>/dev/null | grep -vE 'testRun|autonews|run-autonews' || true; echo "$CRON_LINE"; } | crontab -
echo "    Lịch mới: $CRON_LINE"

echo "==> 7. Kiểm tra"
sleep 5
for u in / /tin-tuc /sitemap.xml; do
  echo "    $u -> $(curl -s -o /dev/null -w '%{http_code}' "http://localhost:3000$u" || echo lỗi)"
done
echo "    Số bài sau deploy: $(node -e 'const d=require("./public/newsData.json");console.log(Array.isArray(d)?d.length:1)') (trước: $NEWS_COUNT)"
echo "==> XONG. Bản sao lưu: $BK"
