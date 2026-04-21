import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "GenRoot | Talk to your roots.",
  description: "AI-driven family memory & cultural heritage platform. | AI 驱动的家族记忆与文化传承平台。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider defaultLang="en">
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
