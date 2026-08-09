import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-archivo",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "http";
  const origin = host ? `${protocol}://${host}` : "http://localhost:3000";
  const previewImage = new URL("/images/guided-goal-discovery-v0.2.0.png", origin).toString();

  return {
    metadataBase: new URL(origin),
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
}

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
