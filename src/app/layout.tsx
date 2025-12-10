import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.scss";
import { Providers } from "./providers";

const font = Space_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Yokai Monitoring Dashboard",
  description: "Мониторинг духовной активности Токио в реальном времени",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={font.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
