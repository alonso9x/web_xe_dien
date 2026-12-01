import fs from "fs";
import path from "path";
import { SITE } from "./site";

export interface NewsArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  publishedAt: string; // ISO
  updatedAt: string; // ISO
}

function readRaw(): any[] {
  const candidates = [
    path.join(/*turbopackIgnore: true*/ process.cwd(), "public", "newsData.json"),
    /*turbopackIgnore: true*/ "/var/www/shop-xe-dien/public/newsData.json",
  ];
  for (const filePath of candidates) {
    try {
      if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) continue;
      const data = JSON.parse(fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf8"));
      return Array.isArray(data) ? data : [data];
    } catch (error) {
      console.error(`Lỗi đọc ${filePath}:`, error);
    }
  }
  return [];
}

function normalizeImage(img: unknown): string {
  let url = typeof img === "string" && img.trim() ? img.trim() : SITE.defaultNewsImage;
  if (!url.startsWith("http") && !url.startsWith("/")) url = "/" + url;
  return url;
}

/**
 * Trả về các bài ĐÃ ĐẾN GIỜ ĐĂNG (publishedAt <= hiện tại), mới nhất trước.
 * Bot viết bài trước và hẹn giờ publishedAt = 07:00, nên bài sẽ tự "lên"
 * đúng 7h sáng (trang tin, chi tiết bài, sitemap đều đọc qua hàm này).
 */
export function getPublishedNews(now: Date = new Date()): NewsArticle[] {
  const nowMs = now.getTime();

  return readRaw()
    .filter((item) => item && item.id && item.title)
    .map((item): NewsArticle => {
      const published = item.publishedAt ?? item.createdAt ?? null;
      const publishedAt = published ? new Date(published).toISOString() : new Date(0).toISOString();
      return {
        id: String(item.id),
        category: item.category || "Tin Tức",
        title: item.title,
        excerpt: item.excerpt || "",
        content: item.content || item.fullContent || "",
        image: normalizeImage(item.imageUrl || item.image),
        publishedAt,
        updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : publishedAt,
      };
    })
    .filter((a) => new Date(a.publishedAt).getTime() <= nowMs)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedArticle(id: string): NewsArticle | null {
  let decoded = id;
  try {
    decoded = decodeURIComponent(id);
  } catch {}
  return getPublishedNews().find((a) => a.id === id || a.id === decoded) ?? null;
}

export function formatDateVN(iso: string): string {
  return new Date(iso).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
}
