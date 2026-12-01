import type { Metadata } from "next";
import { productJsonLd } from "@/lib/site";

const TITLE = "Xe Máy Điện Powelldd Wespan Pro – Giá Tốt tại Long Biên";
const DESCRIPTION = "Mua xe máy điện Powelldd Wespan Pro giá 19.990.000đ tại Xe Điện Minh Anh – 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Powelldd Wespan Pro vẻ đẹp cổ điển đậm chất Ý, đi 80km/lần sạc, trang bị cao cấp. Hotline 091.774.7777.";
const IMAGE = "/images/powelldd/wespan-pro/xam-bac-khi.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/wespan-pro",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Xe Điện Minh Anh",
    url: "/wespan-pro",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Xe máy điện Powelldd Wespan Pro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = productJsonLd({
  slug: "wespan-pro",
  name: "Xe máy điện Powelldd Wespan Pro",
  image: IMAGE,
  description: DESCRIPTION,
  price: 19990000,
});

export default function WespanProLayout({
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
