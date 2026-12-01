import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// Chỉ sử dụng đúng 3 model ông yêu cầu
const MODELS = ["gemini-3.1-flash-lite", "gemini-3.5-flash", "gemini-2.5-flash"];
let modelIndex = 0;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface ArticleResult {
  newTitle: string;
  excerpt: string;
  content: string;
}

// Tối đa số lần thử (qua các model) trước khi bỏ cuộc -> tránh vòng lặp vô hạn làm bot treo cả ngày
const MAX_ATTEMPTS = MODELS.length * 2;

export async function rewriteArticle(rawContent: string, originalTitle: string, attempt = 1): Promise<ArticleResult | null> {
  const modelName = MODELS[modelIndex];
  
  const model = genAI.getGenerativeModel({ 
    model: modelName, 
    generationConfig: { responseMimeType: "application/json" }
  });

  const prompt = `
    Bạn là biên tập viên của "Xe Điện Minh Anh" – cửa hàng xe máy điện, xe đạp điện Powelldd chính hãng tại 547 Đ. Nguyễn Văn Cừ, Bồ Đề, Hà Nội (hotline 091.774.7777).
    Nhiệm vụ: đọc bài báo dưới đây và viết lại thành một bài tin tức HOÀN TOÀN MỚI, tự nhiên, hữu ích cho người đọc ở Hà Nội. Ưu tiên thông tin về xe điện, xe máy điện, xe đạp điện.

    Yêu cầu:
    1. Giọng văn: tích cực, trung lập, đáng tin cậy, không quảng cáo quá mức, không giật tít. Không dùng dấu * trong câu trả lời.
    2. Chuẩn SEO:
       - "newTitle": 50-65 ký tự, chứa từ khoá chính của bài (ví dụ: xe máy điện, xe đạp điện, pin xe điện...).
       - "excerpt": 140-160 ký tự, tóm tắt hấp dẫn, chứa từ khoá chính (dùng làm meta description).
       - "content": 600-1000 từ, có 3-5 tiêu đề phụ dạng Markdown bắt đầu bằng "## " (mỗi tiêu đề một dòng riêng), đoạn văn ngắn 2-4 câu.
    3. Local SEO (chèn TỰ NHIÊN, không nhồi nhét):
       - Nhắc "Xe điện Long Biên" 1 lần và "Xe Điện Minh Anh" 1-2 lần.
       - Liên hệ với người dùng tại Long Biên, Gia Lâm, Hà Nội khi phù hợp với nội dung (đường sá, thời tiết, thói quen di chuyển...) 1-2 lần.
       - Chỉ nhắc 1-3 mẫu xe PHÙ HỢP NHẤT với chủ đề trong danh sách: Dina, Eiko, Fancy, Hazel, Shine, Sweetea, Walkmen, Wespan Pro, Dimoon. Không liệt kê tất cả.
       - Nhắc số điện thoại 091.774.7777 đúng 1 lần ở phần cuối bài.
    4. Thêm góc nhìn đánh giá chuyên môn của Xe Điện Minh Anh. Không copy nguyên văn bài gốc, không bịa số liệu.
    5. Dòng cuối cùng của content viết: "Xe điện Minh Anh - Chất lượng cao tạo niềm tin".
    6. BẮT BUỘC TRẢ VỀ ĐÚNG CẤU TRÚC JSON SAU (Không thêm bất kỳ văn bản nào khác ngoài JSON):
    {
      "newTitle": "Tiêu đề chuẩn SEO 50-65 ký tự",
      "excerpt": "Mô tả 140-160 ký tự",
      "content": "Nội dung Markdown, chia đoạn bằng \\n\\n, tiêu đề phụ bắt đầu bằng ## "
    }

    --- BÀI GỐC ---
    Tiêu đề: ${originalTitle}
    Nội dung: ${rawContent}
  `;

  try {
    console.log(`Đang xử lý với model: ${modelName}`);
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Thành công: nghỉ 3 giây để tránh quota burst
    await sleep(3000); 
    return JSON.parse(responseText) as ArticleResult;

  } catch (error: any) {
    // Nếu gặp lỗi 429 hoặc lỗi model không khả dụng, chuyển model
    console.warn(`⚠️ Lỗi với ${modelName} (lần ${attempt}/${MAX_ATTEMPTS}):`, error?.message || error);
    if (attempt >= MAX_ATTEMPTS) {
      console.error("❌ Đã thử hết số lần cho phép, bỏ qua bài này.");
      return null;
    }
    
    modelIndex = (modelIndex + 1) % MODELS.length; // Chuyển sang model kế tiếp
    await sleep(5000); // Đợi 5 giây trước khi thử lại với model mới
    
    return rewriteArticle(rawContent, originalTitle, attempt + 1); // Thử lại với model mới
  }
}