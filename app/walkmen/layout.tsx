import type { Metadata } from "next";
import { productJsonLd } from "@/lib/site";

const TITLE = "Xe Máy Điện Powelldd Walkmen – Giá Tốt tại Long Biên";
const DESCRIPTION = "Mua xe máy điện Powelldd Walkmen giá 13.800.000đ tại Xe Điện Minh Anh – 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Powelldd Walkmen kiểu dáng thể thao, góc cạnh với đường nét mạnh mẽ, tốc độ 45km/h. Hotline 091.774.7777.";
const IMAGE = "/images/vehicles/walkmen/gallery/anh(7).jpg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/walkmen",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Xe Điện Minh Anh",
    url: "/walkmen",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Xe máy điện Powelldd Walkmen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = productJsonLd({
  slug: "walkmen",
  name: "Xe máy điện Powelldd Walkmen",
  image: IMAGE,
  description: DESCRIPTION,
  price: 13800000,
});

export default function WalkmenLayout({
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
