import type { Metadata } from "next";
import { productJsonLd } from "@/lib/site";

const TITLE = "Xe Máy Điện Powelldd Dina – Giá Tốt tại Long Biên";
const DESCRIPTION = "Mua xe máy điện Powelldd Dina giá 14.990.000đ tại Xe Điện Minh Anh – 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Powelldd Dina thiết kế thanh lịch, màu hồng Blush cá tính, tốc độ tối đa 50km/h, đi 80km/lần sạc. Hotline 091.774.7777.";
const IMAGE = "/images/powelldd/dina/hong-blush.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/dina",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Xe Điện Minh Anh",
    url: "/dina",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Xe máy điện Powelldd Dina" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = productJsonLd({
  slug: "dina",
  name: "Xe máy điện Powelldd Dina",
  image: IMAGE,
  description: DESCRIPTION,
  price: 14990000,
});

export default function DinaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
