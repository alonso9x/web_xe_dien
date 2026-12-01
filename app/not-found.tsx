import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#F4F4F6] px-6 text-center">
      <h1 className="text-3xl font-bold mb-2 text-black">Không tìm thấy trang!</h1>
      <p className="text-neutral-500 mb-8">Trang bạn tìm có thể đã bị xoá hoặc chưa được đăng.</p>
      <div className="flex gap-3">
        <Link href="/" className="bg-black text-white px-6 py-3 rounded-full hover:scale-105 transition-transform flex items-center gap-2">
          <ArrowLeft size={16} /> Trang chủ
        </Link>
        <Link href="/tin-tuc" className="bg-white text-black border border-neutral-200 px-6 py-3 rounded-full hover:scale-105 transition-transform">
          Tin tức
        </Link>
      </div>
    </main>
  );
}
