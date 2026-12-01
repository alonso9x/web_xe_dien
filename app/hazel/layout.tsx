import type { Metadata } from "next";
import { productJsonLd } from "@/lib/site";

const TITLE = "Xe Máy Điện Powelldd Hazel – Giá Tốt tại Long Biên";
const DESCRIPTION = "Mua xe máy điện Powelldd Hazel giá 14.490.000đ tại Xe Điện Minh Anh – 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Powelldd Hazel thiết kế tinh tế trong từng đường nét, nhẹ nhàng, nữ tính, đi 70km/lần sạc. Hotline 091.774.7777.";
const IMAGE = "/images/powelldd/hazel/hong-dao.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/hazel",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Xe Điện Minh Anh",
    url: "/hazel",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Xe máy điện Powelldd Hazel" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = productJsonLd({
  slug: "hazel",
  name: "Xe máy điện Powelldd Hazel",
  image: IMAGE,
  description: DESCRIPTION,
  price: 14490000,
});

export default function HazelLayout({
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
