import type { Metadata } from "next";
import { productJsonLd } from "@/lib/site";

const TITLE = "Xe Máy Điện Powelldd Shine Pro – Giá Tốt tại Long Biên";
const DESCRIPTION = "Mua xe máy điện Powelldd Shine Pro giá 14.990.000đ tại Xe Điện Minh Anh – 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Powelldd Shine Pro dẫn đầu xu hướng cho học sinh, sinh viên, tốc độ 25km/h an toàn, đi 70km/lần sạc. Hotline 091.774.7777.";
const IMAGE = "/images/powelldd/shine-pro/hong-blush.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/shine",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Xe Điện Minh Anh",
    url: "/shine",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Xe máy điện Powelldd Shine Pro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = productJsonLd({
  slug: "shine",
  name: "Xe máy điện Powelldd Shine Pro",
  image: IMAGE,
  description: DESCRIPTION,
  price: 14990000,
});

export default function ShineProLayout({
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
