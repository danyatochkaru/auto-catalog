import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const montserratHeading = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Laurent Motors — автомобили с пробегом и новые",
  description:
    "Каталог автомобилей: фильтры по марке, типу кузова, цене и году. Демонстрационные данные.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        inter.variable,
        montserratHeading.variable
      )}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}