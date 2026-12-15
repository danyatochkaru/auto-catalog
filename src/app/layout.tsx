import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

const title = "Laurent Motors — автомобили с пробегом и новые";
const description = "Каталог автомобилей: фильтры по марке, типу кузова, цене и году. Демонстрационные данные.";

export const metadata: Metadata = {
  metadataBase: new URL("https://laurent-motors.danyatochka.ru"),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Laurent Motors",
    locale: "ru_RU",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        "motion-safe:scroll-smooth",
        inter.variable
      )}
    >
      <body className="min-h-full flex flex-col">

        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t border-black/10 bg-white text-muted-foreground">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-6 py-10 pb-10 md:flex-row md:items-end md:justify-between lg:px-10">
            <div>
              <div className="font-heading text-sm tracking-[0.18em] text-foreground">
                LAURENT MOTORS
              </div>
              <p className="mt-1">Демонстрационные данные. Фото: Wikimedia Commons.</p>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 Laurent Motors</p>
          </div>
          <div className="mx-auto max-w-[1400px] px-6 pb-6 lg:px-10">
            <p className="text-xs text-muted-foreground">
              Все логотипы принадлежат их правообладателям. Использование в демонстрационных целях.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
