import type { Metadata } from "next";
import { productJsonLd } from "@/lib/site";

const TITLE = "Xe Máy Điện Powelldd Fancy – Giá Tốt tại Long Biên";
const DESCRIPTION = "Mua xe máy điện Powelldd Fancy giá 17.990.000đ tại Xe Điện Minh Anh – 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Powelldd Fancy thiết kế thời thượng đậm chất Ý, đi 80km/lần sạc, vận hành êm ái. Hotline 091.774.7777.";
const IMAGE = "/images/powelldd/fancy/xam-magic.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/fancy",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Xe Điện Minh Anh",
    url: "/fancy",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Xe máy điện Powelldd Fancy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = productJsonLd({
  slug: "fancy",
  name: "Xe máy điện Powelldd Fancy",
  image: IMAGE,
  description: DESCRIPTION,
  price: 17990000,
});

export default function FancyLayout({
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
