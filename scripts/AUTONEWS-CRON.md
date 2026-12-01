# Lịch tự động đăng bài lúc 07:00

## Cách hoạt động

1. **05:30** (giờ VN): cron trên VPS chạy `scripts/run-autonews.sh`, bot sẽ cào tin, nhờ AI viết lại rồi lưu vào `public/newsData.json`.
2. Bài được lưu với `publishedAt = 07:00 hôm nay` (giờ VN). **Trước 7h bài bị ẩn**: không hiện trên `/tin-tuc`, link bài trả về 404, và chưa có trong `sitemap.xml`.
3. **Đúng 07:00:00**, bài tự xuất hiện ở cả 3 chỗ trên vì các trang đều đọc lại dữ liệu ở mỗi request (`force-dynamic`). Không cần build lại hay khởi động lại.

Bot chạy sớm 1 tiếng rưỡi vì mỗi lần cào và viết mất khoảng 10–30 phút. Nếu bot xong sau 7h thì bài hiện ngay khi bot chạy xong.

## Cài đặt trên VPS (làm 1 lần)

```bash
cd /var/www/shop-xe-dien
git pull
chmod +x scripts/run-autonews.sh

# Cách 1 (khuyến nghị): đặt múi giờ server về giờ Việt Nam
sudo timedatectl set-timezone Asia/Ho_Chi_Minh
timedatectl            # kiểm tra: Time zone: Asia/Ho_Chi_Minh (+07)

crontab -e
```

Thêm dòng sau vào crontab (và **xoá dòng cron/pm2 cũ của bot** nếu có, để không chạy 2 lần):

```cron
30 5 * * * /var/www/shop-xe-dien/scripts/run-autonews.sh
```

> **Cách 2**, nếu không muốn đổi múi giờ server và server đang chạy UTC: 05:30 giờ VN = 22:30 UTC của ngày hôm trước, nên dòng cron là
> `30 22 * * * /var/www/shop-xe-dien/scripts/run-autonews.sh`
> Bài vẫn lên đúng 07:00 giờ VN vì giờ hẹn được tính theo UTC+7 trong code, không phụ thuộc múi giờ server.

## Lệnh hữu ích

| Việc | Lệnh |
| --- | --- |
| Chạy thử (hẹn 7h nếu đang trước 7h, sau 7h thì đăng ngay) | `npm run news` |
| Đăng ngay lập tức | `npm run news:now` |
| Hẹn 7h sáng mai | `npx tsx scripts/testRun.ts --next` |
| Đổi giờ đăng (ví dụ 8h) | `PUBLISH_HOUR=8 npm run news` (nhớ dời giờ cron tương ứng) |
| Xem log | `tail -f /var/www/shop-xe-dien/logs/autonews.log` |
| Kiểm tra cron | `crontab -l` |

## Lưu ý

- Script dùng `flock` để không bao giờ có 2 bot chạy chồng nhau, và `timeout 80m` để bot không bị treo.
- AI chỉ thử tối đa 6 lần (qua 3 model). Hết 6 lần mà vẫn lỗi thì bỏ qua bài đó, không lặp vô hạn nữa.
