import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DevPulse - 技术博客平台",
    template: "%s | DevPulse"
  },
  description: "DevPulse 是一个专注于技术分享的博客平台，帮助开发者分享知识、交流经验，探索前端开发的无限可能。",
  keywords: ["技术博客", "前端开发", "React", "TypeScript", "Next.js", "JavaScript"],
  authors: [{ name: "DevPulse Team" }],
  creator: "DevPulse",
  metadataBase: new URL("https://devpulse.example.com"),
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://devpulse.example.com",
    title: "DevPulse - 技术博客平台",
    description: "专注于技术分享的博客平台",
    siteName: "DevPulse",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
