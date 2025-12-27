import type { Metadata } from "next";
import { Gaegu, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const gaegu = Gaegu({
  variable: "--font-gaegu",
  weight: ["300", "400", "700"],
  subsets: ["latin"],
});

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "2025 인생 그래프",
  description: "나만의 2025 인생 그래프를 그려보세요",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${gaegu.variable} ${notoSansKR.variable} antialiased bg-bg text-ink font-sans selection:bg-primary/30`}
      >
        {children}
      </body>
    </html>
  );
}
