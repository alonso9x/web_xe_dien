import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, MapPin, Phone } from "lucide-react";
import FallbackImage from './FallbackImage';
import ReactMarkdown from 'react-markdown';
import { getPublishedArticle, getPublishedNews, formatDateVN } from "@/lib/news";
import { SITE, STORE_ID, absoluteUrl } from "@/lib/site";

// Đọc lại dữ liệu mỗi request: bài hẹn giờ chỉ truy cập được khi đã đến giờ đăng.
export const dynamic = 'force-dynamic';

const elegantFont = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap"
});

type Props = { params: Promise<{ id: string }> };

function isInternal(href?: string) {
  if (!href) return false;
  return href.startsWith('/') || href.startsWith('#') || /^https?:\/\/(www\.)?xedienminhanh\.vn/i.test(href);
}

function toRelative(href: string) {
  return href.replace(/^https?:\/\/(www\.)?xedienminhanh\.vn/i, '') || '/';
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const article = getPublishedArticle(id);

  if (!article) {
    return { title: "Không tìm thấy bài viết", robots: { index: false, follow: true } };
  }

  const path = `/tin-tuc/${article.id}`;
  const image = absoluteUrl(article.image);

  return {
    // Tiêu đề bài + hậu tố từ template gốc "| Xe Điện Minh Anh"
    title: article.title,
    description: article.excerpt || `Đọc bài viết chi tiết tại Xe Điện Minh Anh – cửa hàng xe điện Long Biên.`,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "article",
      locale: "vi_VN",
      siteName: SITE.name,
      title: article.title,
      description: article.excerpt,
      url: path,
      images: [{ url: image, alt: article.title }],
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [image],
    }
  };
}

export default async function NewsDetail({ params }: Props) {
  const { id } = await params;
  const article = getPublishedArticle(id);

  // Trả mã 404 thật (không phải trang 200 báo lỗi) -> tránh "soft 404" trên Google
  if (!article) notFound();

  const url = `${SITE.url}/tin-tuc/${article.id}`;
  const imgUrl = article.image;
  const dateStr = formatDateVN(article.publishedAt);
  const related = getPublishedNews().filter((a) => a.id !== article.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        "mainEntityOfPage": { "@type": "WebPage", "@id": url },
        "headline": article.title.slice(0, 110),
        "description": article.excerpt,
        "image": [absoluteUrl(imgUrl)],
        "datePublished": article.publishedAt,
        "dateModified": article.updatedAt,
        "inLanguage": "vi-VN",
        "articleSection": article.category,
        "author": { "@type": "Organization", "name": SITE.name, "url": SITE.url },
        "publisher": {
          "@type": "Organization",
          "@id": STORE_ID,
          "name": SITE.name,
          "logo": { "@type": "ImageObject", "url": SITE.logo }
        },
        "contentLocation": {
          "@type": "Place",
          "name": "Long Biên, Hà Nội"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": `${SITE.url}/` },
          { "@type": "ListItem", "position": 2, "name": "Tin tức", "item": `${SITE.url}/tin-tuc` },
          { "@type": "ListItem", "position": 3, "name": article.title, "item": url },
        ]
      }
    ]
  };

  return (
    <main className={`min-h-screen bg-white text-neutral-800 ${elegantFont.className} font-light`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="w-full bg-white/80 backdrop-blur-2xl z-50 border-b border-neutral-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/tin-tuc" className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-neutral-400 hover:text-black transition-colors">
            <ArrowLeft size={14} /> Quay lại
          </Link>
          <nav aria-label="breadcrumb" className="hidden sm:block text-xs text-neutral-400">
            <Link href="/" className="hover:text-black">Trang chủ</Link>
            <span className="mx-2">/</span>
            <Link href="/tin-tuc" className="hover:text-black">Tin tức</Link>
          </nav>
        </div>
      </header>

      <div className="w-full h-[40vh] md:h-[60vh] relative bg-neutral-100">
        <FallbackImage
          src={imgUrl}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      <article className="max-w-3xl mx-auto px-6 py-16 -mt-32 relative z-10 bg-white rounded-t-[3rem] shadow-2xl shadow-black/5">
        <div className="flex items-center gap-4 text-neutral-500 text-xs font-medium uppercase tracking-widest mb-6">
          <span className="bg-neutral-100 px-3 py-1 rounded-full text-black">{article.category}</span>
          <span className="flex items-center gap-1"><Calendar size={14}/> <time dateTime={article.publishedAt}>{dateStr}</time></span>
        </div>

        <h1 className="text-3xl md:text-5xl font-semibold leading-tight mb-8">
          {article.title}
        </h1>

        <div className="text-lg font-medium text-neutral-600 italic border-l-4 border-red-500 pl-6 mb-10 leading-relaxed">
          {article.excerpt}
        </div>

        <div className="text-neutral-700 leading-loose text-[17px]">
          <ReactMarkdown
            components={{
              // ÉP CĂN ĐỀU 2 LỀ (text-justify) VÀO TẬN CỔ TẤT CẢ CÁC THẺ
              p: ({node, ...props}) => <p className="mb-6 last:mb-0 text-justify w-full" {...props} />,
              ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-6 text-justify w-full" {...props} />,
              ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-6 text-justify w-full" {...props} />,
              blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-neutral-300 pl-4 italic text-neutral-500 mb-6 text-justify w-full" {...props} />,
              // Bài chỉ có 1 thẻ H1 (tiêu đề) -> hạ cấp H1 trong nội dung thành H2
              h1: ({node, ...props}) => <h2 className="text-2xl font-semibold mt-8 mb-4 text-black text-left w-full" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl font-semibold mt-8 mb-4 text-black text-left w-full" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-xl font-semibold mt-6 mb-3 text-black text-left w-full" {...props} />,
              a: ({node, href, ...props}) => {
                // Link nội bộ: mở cùng tab, giữ "link juice"; link ngoài: tab mới
                if (isInternal(href)) {
                  return <Link href={toRelative(href!)} className="text-blue-600 font-semibold hover:text-blue-800 underline transition-colors">{props.children}</Link>;
                }
                return (
                  <a
                    {...props}
                    href={href}
                    className="text-blue-600 font-semibold hover:text-blue-800 underline transition-colors"
                    target={href?.startsWith('http') ? "_blank" : undefined}
                    rel={href?.startsWith('http') ? "noopener noreferrer" : undefined}
                  />
                );
              },
              strong: ({node, ...props}) => <strong className="font-semibold text-black" {...props} />
            }}
          >
            {article.content}
          </ReactMarkdown>
        </div>

        <div className="mt-16 p-8 bg-neutral-50 rounded-3xl text-center border border-neutral-100">
          <h2 className="text-xl font-semibold mb-3">Bạn quan tâm đến các dòng xe điện tại Minh Anh?</h2>
          <p className="text-neutral-500 mb-2">Liên hệ ngay để nhận báo giá và ưu đãi mới nhất hôm nay.</p>
          <address className="not-italic text-sm text-neutral-500 mb-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
            <a href={SITE.mapUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-black"><MapPin size={14}/> {SITE.addressDisplay}</a>
            <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-1 font-semibold text-black"><Phone size={14}/> {SITE.phoneDisplay}</a>
          </address>
          <a href={SITE.zalo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-red-600 transition-colors">
            Chat qua Zalo <ArrowRight size={16} />
          </a>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-semibold mb-6 text-black">Bài viết liên quan</h2>
            <ul className="space-y-4">
              {related.map((r) => (
                <li key={r.id}>
                  <Link href={`/tin-tuc/${r.id}`} className="group flex items-center justify-between gap-4 border-b border-neutral-100 pb-4">
                    <span className="font-medium group-hover:text-red-600 transition-colors">{r.title}</span>
                    <ArrowRight size={16} className="shrink-0 text-neutral-400 group-hover:text-red-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
