import type { Metadata } from "next";
import { productJsonLd } from "@/lib/site";

const TITLE = "Xe Máy Điện Powelldd Eiko – Giá Tốt tại Long Biên";
const DESCRIPTION = "Mua xe máy điện Powelldd Eiko giá 11.990.000đ tại Xe Điện Minh Anh – 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Powelldd Eiko nhỏ gọn, linh hoạt cho di chuyển đô thị, tích hợp iMA AI, Smartkey Pro và ắc quy Graphene bền bỉ. Hotline 091.774.7777.";
const IMAGE = "/images/powelldd/eiko/do-fire.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/eiko",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Xe Điện Minh Anh",
    url: "/eiko",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Xe máy điện Powelldd Eiko" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = productJsonLd({
  slug: "eiko",
  name: "Xe máy điện Powelldd Eiko",
  image: IMAGE,
  description: DESCRIPTION,
  price: 11990000,
});

export default function EikoLayout({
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
