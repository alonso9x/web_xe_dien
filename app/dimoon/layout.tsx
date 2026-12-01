import type { Metadata } from "next";
import { productJsonLd } from "@/lib/site";

const TITLE = "Xe Máy Điện Powelldd Dimoon – Giá Tốt tại Long Biên";
const DESCRIPTION = "Mua xe máy điện Powelldd Dimoon giá 17.990.000đ tại Xe Điện Minh Anh – 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Powelldd Dimoon tích hợp công nghệ AI, quãng đường tới 100km/lần sạc, thiết kế thời thượng. Hotline 091.774.7777.";
const IMAGE = "/images/powelldd/dimoon/trang-bang-suong.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/dimoon",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Xe Điện Minh Anh",
    url: "/dimoon",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Xe máy điện Powelldd Dimoon" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = productJsonLd({
  slug: "dimoon",
  name: "Xe máy điện Powelldd Dimoon",
  image: IMAGE,
  description: DESCRIPTION,
  price: 17990000,
});

export default function DimoonLayout({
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
