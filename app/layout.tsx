import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Commons Works — 동네가 움직여, 지역이 스스로 작동하도록",
  description:
    "커먼즈웍스는 동네 기반 하이퍼로컬 공동체와 전국 로컬 생태계를 연결하는 사회적 인프라를 기획하고 운영합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={notoSansKR.className}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
