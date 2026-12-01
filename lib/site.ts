// Thông tin NAP (Name - Address - Phone) dùng chung toàn site.
// Giữ GIỐNG HỆT với Google Business Profile để tối ưu Local SEO.
export const SITE = {
  url: "https://xedienminhanh.vn",
  name: "Xe Điện Minh Anh",
  legalName: "Xe điện Minh Anh - Xe điện Long Biên",
  phone: "0917747777",
  phoneDisplay: "091.774.7777",
  phoneIntl: "+84917747777",
  zalo: "https://zalo.me/0917747777",
  streetAddress: "547 Đ. Nguyễn Văn Cừ",
  locality: "Bồ Đề",
  region: "Hà Nội",
  postalCode: "123000",
  country: "VN",
  addressDisplay: "547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội 123000, Việt Nam",
  // Toạ độ + CID lấy từ listing Google Maps "Xe Điện Minh Anh - Xe Điện Long Biên"
  geo: { lat: 21.0495151, lng: 105.8829192 },
  mapUrl: "https://www.google.com/maps?cid=13872265762519025424",
  mapEmbedUrl: "https://maps.google.com/maps?cid=13872265762519025424&hl=vi&z=17&output=embed",
  logo: "https://xedienminhanh.vn/images/banner/banner-seo(3).png",
  defaultNewsImage: "/images/default-news.jpg",
  // Khu vực phục vụ: giúp Google hiểu phạm vi địa lý của cửa hàng
  areaServed: [
    "Long Biên",
    "Bồ Đề",
    "Gia Lâm",
    "Ngọc Lâm",
    "Gia Thụy",
    "Việt Hưng",
    "Phúc Lợi",
    "Hoàn Kiếm",
    "Đông Anh",
    "Hà Nội",
  ],
  sameAs: [
    "https://www.facebook.com/profile.php?id=61585209534176",
    "https://www.tiktok.com/@powelldd.long.bien",
    "https://zalo.me/0917747777",
  ],
} as const;

export const STORE_ID = `${SITE.url}/#store`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE.url}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

// Schema Product dùng chung cho các trang xe
export function productJsonLd(p: {
  slug: string;
  name: string;
  image: string;
  description: string;
  price: number;
}) {
  const url = `${SITE.url}/${p.slug}`;
  const nextYear = new Date().getFullYear() + 1;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: p.name,
        image: absoluteUrl(p.image),
        description: p.description,
        sku: `POWELLDD-${p.slug.toUpperCase()}`,
        brand: { "@type": "Brand", name: "Powelldd" },
        offers: {
          "@type": "Offer",
          url,
          priceCurrency: "VND",
          price: String(p.price),
          // Luôn còn hạn: tránh cảnh báo "priceValidUntil đã hết hạn" trong Search Console
          priceValidUntil: `${nextYear}-12-31`,
          itemCondition: "https://schema.org/NewCondition",
          availability: "https://schema.org/InStock",
          availableAtOrFrom: { "@id": STORE_ID },
          seller: { "@id": STORE_ID },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "Xe máy điện", item: `${SITE.url}/#san-pham` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
    ],
  };
}
