import { getLatestNewsLinks, fetchNewsContent } from './scraper';
import { rewriteArticle } from './aiService';
import * as fs from 'fs';
import path from 'path';

// ========================================================
// HÀM CHỌN NGẪU NHIÊN CTA (Đa dạng hóa SEO & Chuyển đổi)
// ========================================================
function getRandomCTA(): string {
  const ctaTemplates = [
    `\n\n---\n💡 **Bạn đang tìm kiếm xe điện bền bỉ và chất lượng?** Khám phá ngay các mẫu xe mới nhất tại [Xe Điện Minh Anh - Xe điện Long Biên; hotline 091.774.7777](https://xedienminhanh.vn) để nhận ưu đãi hấp dẫn hôm nay!`,
    `\n\n---\n🛠️ **Xe máy điện tiết kiệm - an toàn - hiện đại.** Đến [Xe Điện Minh Anh - Xe điện Long Biên; hotline 091.774.7777](https://xedienminhanh.vn) để trải nghiệm dịch vụ bảo hành chính hãng và hỗ trợ kỹ thuật tận tâm nhất.`,
    `\n\n---\n🎯 **Lựa chọn thông minh cho di chuyển đô thị.** Xem ngay bảng giá chi tiết và các mẫu xe điện hot nhất thị trường tại [Xe Điện Minh Anh - Xe điện Long Biên;hotline 091.774.7777](https://xedienminhanh.vn).`,
    `\n\n---\n⚡ **Gia nhập cộng đồng di chuyển xanh cùng Xe Điện Minh Anh - Xe điện Long Biên.** Liên hệ ngay [tại đây](https://xedienminhanh.vn) để nhận tư vấn miễn phí dòng xe phù hợp với nhu cầu của bạn.`,
    `\n\n---\n💰 **Mua xe điện giá tốt - Nhận quà liền tay.** Đừng bỏ lỡ cơ hội sở hữu chiếc xe ưng ý tại [Xe Điện Minh Anh - Xe điện Long Biên; hotline 091.774.7777](https://xedienminhanh.vn) với chính sách trả góp cực ưu đãi.`
  ];
  return ctaTemplates[Math.floor(Math.random() * ctaTemplates.length)];
}

// ========================================================
// [HÀM ĐỘ THÊM] TỰ ĐỘNG GẮN LINK NỘI BỘ & LIÊN HỆ
// ========================================================
function autoInsertLinks(content: string): string {
  let modifiedContent = content;

  // 1. GẮN LINK TỪ KHÓA SEO SẢN PHẨM & TRANG CHỦ
  const seoKeywords = [
    // Từ khoá DÀI đặt trước, để "xe điện Long Biên" không bị "xe điện" chiếm mất
    { keyword: "xe điện Long Biên", url: "https://xedienminhanh.vn" },
    { keyword: "xe máy điện", url: "https://xedienminhanh.vn/#san-pham" },
    { keyword: "tin tức xe điện", url: "https://xedienminhanh.vn/tin-tuc" },
    // Dựa theo cây thư mục app/ của ông để link chéo đúng chuẩn:
    { keyword: "Dimoon", url: "https://xedienminhanh.vn/dimoon" },
    { keyword: "Dina", url: "https://xedienminhanh.vn/dina" },
    { keyword: "Eiko", url: "https://xedienminhanh.vn/eiko" },
    { keyword: "Fancy", url: "https://xedienminhanh.vn/fancy" },
    { keyword: "Hazel", url: "https://xedienminhanh.vn/hazel" },
    { keyword: "Shine", url: "https://xedienminhanh.vn/shine" },
    { keyword: "Sweetea", url: "https://xedienminhanh.vn/sweetea" },
    { keyword: "Walkmen", url: "https://xedienminhanh.vn/walkmen" },
    { keyword: "Wespan Pro", url: "https://xedienminhanh.vn/wespan-pro" },
  ];

  seoKeywords.forEach(item => {
    // Regex siêu chuẩn: Tìm từ khóa nhưng BỎ QUA nếu từ khóa đó đã nằm trong 1 cái link [text](url) khác.
    // Dùng cờ 'i' (không phân biệt hoa thường). KHÔNG dùng cờ 'g' để CHỈ CHÈN 1 LẦN DUY NHẤT mỗi từ khóa -> Tránh bị Google phạt tội Spam link (Keyword Stuffing).
    const regex = new RegExp(`(?<!\\[[^\\]]*?)\\b(${item.keyword})\\b(?![^\\[]*?\\])`, 'i');
    modifiedContent = modifiedContent.replace(regex, `[$1](${item.url})`);
  });

  // 2. GẮN LINK SĐT & ZALO (Cái này thì cứ gặp ở đâu là chèn link ở đó)
  
  // Bắt các định dạng sđt: 091.774.7777 hoặc 0917747777 hoặc 091 774 7777
  modifiedContent = modifiedContent.replace(/(?<!\\[[^\\]]*?)\b(091\.?774\.?7777|091 774 7777)\b(?![^\\[]*?\\])/g, '[091.774.7777](tel:0917747777)');
  
  // Bắt chữ Zalo
  modifiedContent = modifiedContent.replace(/(?<!\\[[^\\]]*?)\b(zalo)\b(?![^\\[]*?\\])/gi, '[Zalo](https://zalo.me/0917747777)');

  return modifiedContent;
}

// Hàm tự động đẻ ra ID siêu chuẩn từ tiêu đề
// (xử lý chữ "đ" -> "d": trước đây "xe máy điện" bị thành "xe-may-ien")
function generateSlug(text: string, maxLength = 80) {
  let slug = text.toLowerCase()
    .replace(/đ/g, 'd')
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  if (slug.length > maxLength) {
    slug = slug.slice(0, maxLength);
    const lastDash = slug.lastIndexOf('-');
    if (lastDash > 40) slug = slug.slice(0, lastDash);
  }
  return slug;
}

// ========================================================
// HẸN GIỜ ĐĂNG BÀI: bài được viết trước, nhưng chỉ HIỆN trên web
// (trang tin, chi tiết, sitemap) khi tới publishedAt = 07:00 giờ VN.
//   - Chạy trước 07:00  -> hẹn 07:00 hôm nay
//   - Chạy sau 07:00    -> đăng ngay (chạy tay trong ngày)
//   - Tham số --now     -> luôn đăng ngay
//   - Tham số --next    -> luôn hẹn 07:00 của lần kế tiếp (kể cả ngày mai)
//   - Đổi giờ: biến môi trường PUBLISH_HOUR (mặc định 7)
// Việt Nam cố định UTC+7, không đổi giờ mùa hè -> tính độc lập múi giờ server.
// ========================================================
function getPublishTime(now: Date = new Date()): Date {
  const args = process.argv.slice(2);
  if (args.includes('--now')) return now;

  const hour = Number(process.env.PUBLISH_HOUR ?? 7);
  const VN_OFFSET_HOURS = 7;
  const vnNow = new Date(now.getTime() + VN_OFFSET_HOURS * 3600_000);
  const slotToday = new Date(Date.UTC(
    vnNow.getUTCFullYear(), vnNow.getUTCMonth(), vnNow.getUTCDate(), hour - VN_OFFSET_HOURS, 0, 0, 0
  ));

  if (now < slotToday) return slotToday;
  if (args.includes('--next')) return new Date(slotToday.getTime() + 24 * 3600_000);
  return now;
}

// HÀM CHECK ẢNH MỚI: Bổ sung Header để lách chặn bot
async function checkImage(url: string | null | undefined): Promise<{ valid: boolean; reason: string }> {
  if (!url || typeof url !== 'string' || !url.startsWith('http') || url.length < 10) 
    return { valid: false, reason: "URL sai/trống" };

  try {
    const response = await fetch(url, { 
      method: 'HEAD',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/126.0.0.0',
        'Referer': new URL(url).origin,
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
      }
    });
    
    if (response.ok) return { valid: true, reason: "OK" };
    return { valid: false, reason: `HTTP Status ${response.status}` };
  } catch (e: any) {
    return { valid: false, reason: e.message || "Connection Failed" };
  }
}

async function run() {
  console.log("🚀 BẮT ĐẦU QUÁ TRÌNH TỰ ĐỘNG CÀO TIN CHUYÊN SÂU...");
  
  const targetKeywords = [
    "kiến thức sử dụng xe máy điện",
    "mẹo bảo dưỡng xe điện",
    "Bí kíp chọn xe điện",
    "kinh nghiệm đi xe máy điện",
    "xe điện",
    "xe máy điện Vinfast",
    "xe máy điện Powelldd",
    "Aimatech",
    "xe máy điện TMT",
  ];

  let newsList: any[] = [];

  for (const kw of targetKeywords) {
    console.log(`🔍 Đang quét tin tức cho từ khóa: "${kw}"...`);
    const links = await getLatestNewsLinks(kw);
    if (links && links.length > 0) {
      newsList = newsList.concat(links.slice(0, 2));
    }
  }

  newsList = newsList.filter((value, index, self) =>
    self.findIndex(t => t.link === value.link) === index
  );

  if (newsList.length === 0) {
    console.log("❌ Không tìm thấy bài viết mới nào thuộc các chủ đề trên.");
    return;
  }

  let healthyQueue: any[] = [];
  let fallbackQueue: any[] = [];

  console.log(`\n📌 Tổng cộng gom được ${newsList.length} bài. Đang sàng lọc ảnh...`);

  for (const news of newsList) {
    const scrapedData = await fetchNewsContent(news.link);
    if (!scrapedData || scrapedData.error || !scrapedData.content || scrapedData.content.length < 200) {
      console.log(`⏭️ Bỏ qua: ${scrapedData?.error || "Không bóc được dữ liệu hoặc bài quá ngắn"}`);
      continue;
    }

    let imageUrl = scrapedData.imageUrl;
    if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.includes('images/')) {
      try {
        imageUrl = new URL(imageUrl, news.link).href;
      } catch (e) {
      }
    }

    const finalScrapedData = { ...scrapedData, imageUrl: imageUrl };

    if (imageUrl && imageUrl.includes('images/')) {
        healthyQueue.push({ ...news, ...finalScrapedData });
    } else {
        const imgStatus = await checkImage(imageUrl);
        if (imgStatus.valid) {
            healthyQueue.push({ ...news, ...finalScrapedData });
        } else {
            console.log(`⚠️ Bài "${news.title}" ảnh lỗi [${imgStatus.reason}]. Link: ${imageUrl}, đẩy vào dự phòng.`);
            fallbackQueue.push({ ...news, ...finalScrapedData });
        }
    }
  }

  let success = false;
  let finalItem: any = null;
  let finalAiResult: any = null;

  if (healthyQueue.length > 0) {
    console.log(`\n🎲 Tìm thấy ${healthyQueue.length} bài hàng xịn. Tiến hành trộn ngẫu nhiên để chọn bài...`);
    for (let i = healthyQueue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [healthyQueue[i], healthyQueue[j]] = [healthyQueue[j], healthyQueue[i]];
    }
  }

  for (let i = 0; i < healthyQueue.length; i++) {
    const item = healthyQueue[i];
    console.log(`\n🎲 [Lượt chọn ngẫu nhiên] Đang thử bài [${i + 1}/${healthyQueue.length} - Hàng xịn]: ${item.title}`);
    
    const aiResult = await rewriteArticle(item.content, item.title);
    if (aiResult) {
      finalItem = item;
      finalAiResult = aiResult;
      success = true;
      break;
    }
  }

  if (!success && fallbackQueue.length > 0) {
    console.log("\n🚨 Hàng xịn đã tạch hết, đang bốc thăm 1 bài từ hàng dự phòng...");
    const randomIdx = Math.floor(Math.random() * fallbackQueue.length);
    const item = fallbackQueue[randomIdx];
    
    console.log(`➡️ Đang thử cứu bài: ${item.title}`);
    const aiResult = await rewriteArticle(item.content, item.title);
    if (aiResult) {
      finalItem = item;
      finalAiResult = aiResult;
      success = true;
    }
  }

  if (success && finalItem && finalAiResult) {
    const rawContent = Array.isArray(finalAiResult.content) 
        ? finalAiResult.content.join('\n\n') 
        : String(finalAiResult.content);
    
    // ==========================================
    // NHÚNG HÀM SEO VÀO ĐÂY (Xử lý content trước khi gắn CTA)
    // ==========================================
    const seoOptimizedContent = autoInsertLinks(rawContent);

    // CHÈN CTA NGẪU NHIÊN VÀO CUỐI BÀI (Đã tối ưu SEO)
    const contentString = seoOptimizedContent + getRandomCTA();

    console.log("\n==============================================");
    console.log("🎉 KẾT QUẢ AI ĐÃ VIẾT VÀ TỐI ƯU SEO INTERNAL LINK XONG.");
    console.log("==============================================\n");
    
    const dir = path.join(process.cwd(), 'public');
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir, { recursive: true });
    }
    const filePath = path.join(dir, 'newsData.json');

    let currentData: any[] = [];
    if (fs.existsSync(filePath)) {
      try {
        const fileContents = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(fileContents);
        currentData = Array.isArray(parsed) ? parsed : [parsed]; 
      } catch (e) {
        console.log("⚠️ File JSON cũ trống hoặc lỗi, bắt đầu tạo mảng mới.");
      }
    }

    const finalTitle = finalAiResult.newTitle || finalItem.title;
    const isDuplicate = currentData.some(item => item.title === finalTitle);
    
    if (isDuplicate) {
      console.log(`❌ BỎ QUA: Bài viết "${finalTitle}" đã có trên web!`);
    } else {
      let finalImage = finalItem.imageUrl;
      
      if (finalItem.link && finalItem.link.includes('dantri.com.vn')) {
          console.log("🛑 Nguồn Dân Trí: Chủ động bỏ qua ảnh gốc.");
          finalImage = "/images/default-news.jpg"; 
      } else if (!finalImage || finalImage.trim() === "") {
          console.log("⚠️ Không có ảnh hợp lệ, dùng ảnh mặc định!");
          finalImage = "/images/default-news.jpg";
      } else {
          if (!finalImage.startsWith('/') && !finalImage.startsWith('http')) {
              finalImage = '/' + finalImage;
          }
          console.log(`✅ Sử dụng ảnh thành công: ${finalImage}`);
      }

      const publishAt = getPublishTime();
      let slug = generateSlug(finalTitle);
      if (currentData.some(item => item.id === slug)) {
        slug = `${slug}-${Date.now().toString(36)}`;
      }

      const articleData = {
          id: slug, 
          category: "Tin Tức",
          title: finalTitle,
          excerpt: finalAiResult.excerpt,
          content: contentString,
          imageUrl: finalImage, 
          createdAt: publishAt.toISOString(),
          publishedAt: publishAt.toISOString(),
          generatedAt: new Date().toISOString()
      };

      currentData.unshift(articleData);
      if (currentData.length > 50) currentData.length = 50;

      fs.writeFileSync(filePath, JSON.stringify(currentData, null, 2), 'utf8');
      console.log(`✅ Đã thêm bài viết mới vào kho dữ liệu! (ID: ${articleData.id})`);
      const vnTime = publishAt.toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
      console.log(publishAt.getTime() > Date.now()
        ? `⏰ Bài đã HẸN GIỜ, sẽ tự hiện trên web lúc ${vnTime} (giờ VN).`
        : `🚀 Bài đã hiện trên web ngay (${vnTime}).`);
    }
  } else {
    console.log("\n❌ Đã quét hết các chủ đề nhưng không có bài nào mới hoặc lỗi AI.");
  }
}

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ BOT CRASH:", err);
    process.exit(1);
  });