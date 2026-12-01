import type { MetadataRoute } from "next";
import { getPublishedNews } from "@/lib/news";
import { SITE, absoluteUrl } from "@/lib/site";

// Render lại mỗi request: bài hẹn giờ 07:00 chỉ vào sitemap khi đã đến giờ đăng.
export const dynamic = 'force-dynamic';

const baseUrl = SITE.url;

const PRODUCT_PAGES: { slug: string; image: string }[] = [
  { slug: "wespan-pro", image: "/images/powelldd/wespan-pro/xam-bac-khi.png" },
  { slug: "dimoon", image: "/images/powelldd/dimoon/trang-bang-suong.png" },
  { slug: "fancy", image: "/images/powelldd/fancy/xam-magic.png" },
  { slug: "shine", image: "/images/powelldd/shine-pro/hong-blush.png" },
  { slug: "dina", image: "/images/powelldd/dina/hong-blush.png" },
  { slug: "hazel", image: "/images/powelldd/hazel/hong-dao.png" },
  { slug: "walkmen", image: "/images/vehicles/walkmen/gallery/anh(7).jpg" },
  { slug: "sweetea", image: "/images/powelldd/sweetea/kem-tra-sua.png" },
  { slug: "eiko", image: "/images/powelldd/eiko/do-fire.png" },
];

// Cập nhật ngày này mỗi khi sửa nội dung trang sản phẩm / trang chủ
const STATIC_LAST_MODIFIED = new Date("2026-12-01");

export default function sitemap(): MetadataRoute.Sitemap {
  const news = getPublishedNews();
  const latestNews = news[0] ? new Date(news[0].publishedAt) : STATIC_LAST_MODIFIED;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [absoluteUrl("/images/banner/banner-seo(3).png")],
    },
    ...PRODUCT_PAGES.map((p) => ({
      url: `${baseUrl}/${p.slug}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: [absoluteUrl(p.image)],
    })),
    {
      url: `${baseUrl}/tin-tuc`,
      lastModified: latestNews,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  const newsRoutes: MetadataRoute.Sitemap = news.map((article) => ({
    url: `${baseUrl}/tin-tuc/${article.id}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [absoluteUrl(article.image)],
  }));

  return [...staticRoutes, ...newsRoutes];
}
