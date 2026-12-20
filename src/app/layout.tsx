import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "林宥丞 You-Cheng Lin | 個人履歷與商城",
  description: "機械為骨、電子為經、資訊為魂的跨域工程師。作品集、履歷與數位商品商城。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
