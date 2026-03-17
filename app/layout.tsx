import type { Metadata } from "next";
import "./globals.css";
import { siteContent } from "./portfolio-data";

export const metadata: Metadata = {
  title: `${siteContent.name} | ${siteContent.role}`,
  description:
    "Portfolio of Okolie Glory, a full-stack developer building modern web experiences with clean UI and dependable implementation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
