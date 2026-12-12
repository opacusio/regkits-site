import type { Metadata } from "next";
import { PayShell, PayVnSection, PayCrossLinks } from "@/components/pay/Sections";

export const metadata: Metadata = {
  title: "Thanh toán & giao hàng — RegKit (VietQR BIDV)",
  description:
    "Thanh toán bộ kit RegKit tại Việt Nam: VietQR BIDV — chuyển khoản nhanh 24/7, hộ kinh doanh nhận trực tiếp. Bộ file được gửi qua email trong vòng một ngày làm việc. Mã FIRST10 — giảm 20%.",
  alternates: {
    canonical: "/pay/vn/",
    languages: { en: "/pay/en/", ru: "/pay/ru/", vi: "/pay/vn/", "x-default": "/pay/" },
  },
};

export default function PayVnPage() {
  return (
    <PayShell
      badge="Thanh toán — Việt Nam"
      title="Thanh toán và giao hàng RegKit"
      contactLabel="Câu hỏi về thanh toán:"
      homeHref="/vi/"
      intro={
        <>
          Bạn chuyển tiền trực tiếp cho hộ kinh doanh — không trung gian, không subscription,
          không tự động trừ tiền. Bộ file được gửi qua email trong vòng một ngày làm việc. Mã
          giảm giá <span className="font-bold text-navy-900">FIRST10</span> — giảm 20% cho 10
          khách hàng đầu tiên: chỉ cần nêu mã trong email.
        </>
      }
    >
      <PayVnSection />
      <PayCrossLinks current="vn" />
    </PayShell>
  );
}
