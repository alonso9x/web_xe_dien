import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE, STORE_ID, WEBSITE_ID } from "@/lib/site";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

const HOME_TITLE = "Xe Điện Long Biên | Xe Điện Minh Anh – Đại Lý Xe Máy Điện Chính Hãng";
const HOME_DESCRIPTION =
  "Xe Điện Minh Anh – cửa hàng xe máy điện, xe đạp điện Powelldd chính hãng tại 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội. Giá tốt, trả góp, bảo hành chính hãng. Hotline 091.774.7777.";
const OG_IMAGE = "/images/banner/banner-seo(3).png";

export const viewport: Viewport = {
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: "%s | Xe Điện Minh Anh",
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE.name,
  keywords: [
    "xe điện Long Biên",
    "xe máy điện Long Biên",
    "xe đạp điện Long Biên",
    "cửa hàng xe điện Bồ Đề",
    "xe điện Nguyễn Văn Cừ",
    "xe điện Gia Lâm",
    "xe máy điện Hà Nội",
    "Powelldd Long Biên",
    "Xe Điện Minh Anh",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Xe máy điện",
  // Không đặt canonical ở layout gốc: nó sẽ bị kế thừa xuống mọi trang con.
  formatDetection: {
    telephone: true,
    address: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    siteName: SITE.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Xe Điện Minh Anh – Xe điện Long Biên" }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE],
  },
  // Thẻ meta địa lý (Local SEO)
  other: {
    "geo.region": "VN-HN",
    "geo.placename": "Bồ Đề, Hà Nội",
    "geo.position": `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
  },
};

const products = [
  { slug: "wespan-pro", name: "Xe máy điện Powelldd Wespan Pro", price: 19990000 },
  { slug: "dimoon", name: "Xe máy điện Powelldd Dimoon", price: 17990000 },
  { slug: "fancy", name: "Xe máy điện Powelldd Fancy", price: 17990000 },
  { slug: "shine", name: "Xe máy điện Powelldd Shine Pro", price: 14990000 },
  { slug: "dina", name: "Xe máy điện Powelldd Dina", price: 14990000 },
  { slug: "hazel", name: "Xe máy điện Powelldd Hazel", price: 14490000 },
  { slug: "walkmen", name: "Xe máy điện Powelldd Walkmen", price: 13800000 },
  { slug: "sweetea", name: "Xe máy điện Powelldd Sweetea", price: 13800000 },
  { slug: "eiko", name: "Xe máy điện Powelldd Eiko", price: 11990000 },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE.url}/`,
      name: SITE.name,
      alternateName: ["Xe điện Long Biên", "xedienminhanh.vn"],
      inLanguage: "vi-VN",
      publisher: { "@id": STORE_ID },
    },
    {
      "@type": ["MotorcycleDealer", "AutomotiveBusiness"],
      "@id": STORE_ID,
      name: SITE.name,
      alternateName: SITE.legalName,
      description: HOME_DESCRIPTION,
      url: `${SITE.url}/`,
      telephone: SITE.phoneIntl,
      priceRange: "10.000.000đ - 20.500.000đ",
      currenciesAccepted: "VND",
      paymentAccepted: "Tiền mặt, Chuyển khoản, Trả góp",
      hasMap: SITE.mapUrl,
      logo: { "@type": "ImageObject", url: SITE.logo },
      image: [
        `${SITE.url}/images/banner/banner-seo(1).png`,
        `${SITE.url}/images/banner/banner-seo(2).png`,
        `${SITE.url}/images/banner/banner-seo(3).png`,
        `${SITE.url}/images/banner/banner-seo(4).png`,
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.streetAddress,
        addressLocality: SITE.locality,
        addressRegion: SITE.region,
        postalCode: SITE.postalCode,
        addressCountry: SITE.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE.geo.lat,
        longitude: SITE.geo.lng,
      },
      areaServed: SITE.areaServed.map((name) => ({ "@type": "Place", name })),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE.phoneIntl,
        contactType: "sales",
        areaServed: "VN",
        availableLanguage: ["Vietnamese"],
      },
      brand: { "@type": "Brand", name: "Powelldd" },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "21:00",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Xe máy điện Powelldd chính hãng",
        itemListElement: products.map((p) => ({
          "@type": "Offer",
          url: `${SITE.url}/${p.slug}`,
          price: String(p.price),
          priceCurrency: "VND",
          itemOffered: { "@id": `${SITE.url}/${p.slug}#product`, "@type": "Product", name: p.name },
        })),
      },
      sameAs: SITE.sameAs,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className={montserrat.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-11WYGY4N4Z"
        />
        <Script
          id="google-tags"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-11WYGY4N4Z');
              gtag('config', 'AW-18262483267');
            `,
          }}
        />

        {children}
      </body>
    </html>
  );
}
