import type { Metadata } from "next";
import { productJsonLd } from "@/lib/site";

const TITLE = "Xe Máy Điện Powelldd Sweetea – Giá Tốt tại Long Biên";
const DESCRIPTION = "Mua xe máy điện Powelldd Sweetea giá 13.800.000đ tại Xe Điện Minh Anh – 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Powelldd Sweetea nhỏ gọn, dễ thương và cực kỳ nữ tính, đi 70km/lần sạc. Hotline 091.774.7777.";
const IMAGE = "/images/powelldd/sweetea/kem-tra-sua.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/sweetea",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Xe Điện Minh Anh",
    url: "/sweetea",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Xe máy điện Powelldd Sweetea" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = productJsonLd({
  slug: "sweetea",
  name: "Xe máy điện Powelldd Sweetea",
  image: IMAGE,
  description: DESCRIPTION,
  price: 13800000,
});

export default function SweeteaLayout({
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
