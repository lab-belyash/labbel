import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Лаборатория Беляш – перевод иностранных песен",
  description:
    "Лаборатория Беляш – это сообщество по переводу популярных англоязычных песен, а также новости IT-сферы и разные решения frontend-разработки.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body className={`${montserrat.className} antialiased`}>{children}</body>
    </html>
  );
}
