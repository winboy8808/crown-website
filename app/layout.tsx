import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CROWN 皇冠 | 智能门控 & 洁净室解决方案",
  description: "冠能智能门&洁净室 — 专业提供自动门、智能锁、洁净室、手术室、铝合金门窗、玻璃工程及智能门控系统。服务东南亚，品质卓越。",
  keywords: "自动门, 智能锁, 洁净室, 手术室, 铝合金门窗, 玻璃工程, Crown SmartDoor, 柬埔寨",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Noto+Sans+SC:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
