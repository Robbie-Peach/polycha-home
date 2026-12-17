import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-archivo",
});

const siteOrigin = "https://polycha.loc.cc";
const previewImage = new URL("/images/guided-goal-discovery-v0.2.0.png", siteOrigin).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "AI VibeCoding 作品集",
  description: "一处收藏 AI 影像、Codex Skill、分镜与创作手札的个人作品集。",
  openGraph: {
    title: "AI VibeCoding 作品集",
    description: "从影像到可复用的 Skill，记录作品与它们的创作路径。",
    images: [{ url: previewImage, width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI VibeCoding 作品集",
    description: "从影像到可复用的 Skill，记录作品与它们的创作路径。",
    images: [previewImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${archivo.variable} antialiased`}>{children}</body>
    </html>
  );
}
