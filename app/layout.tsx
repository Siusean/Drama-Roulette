import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "短剧剧情抽奖机 | Drama Roulette",
  description: "转动命运的轮盘，生成你的专属短剧剧情 - 短剧编剧、MCN、创作者的灵感工具",
  keywords: ["短剧", "剧情生成", "编剧工具", "创意", "抽奖机", "短剧创作"],
  authors: [{ name: "Drama Roulette Team" }],
  openGraph: {
    title: "短剧剧情抽奖机 | Drama Roulette",
    description: "转动命运的轮盘，生成你的专属短剧剧情",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
