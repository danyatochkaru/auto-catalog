import Image from "next/image";
import { IconArrowDown } from "@tabler/icons-react";
import { cars } from "@/data/cars";
import { Header } from "@/components/Header";
import { Catalog } from "@/components/Catalog";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  const brandCount = new Set(cars.map((c) => c.brand)).size;
  const minPrice = Math.min(...cars.map((c) => c.price));
  const minPriceFormatted = new Intl.NumberFormat("ru-RU").format(minPrice);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <div className="flex items-center justify-center gap-2.5 pt-6 text-foreground sm:pt-7">
        <Image src="/front-car-logo.svg" alt="" width={24} height={24} className="size-6" />
        <span className="text-base font-semibold tracking-[0.22em] sm:text-lg">LAURENT MOTORS</span>
      </div>

      <section id="top" className="mx-auto w-full max-w-[1400px] px-6 pb-12 pt-8 lg:px-10 lg:pb-16 lg:pt-10">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <h1 className="font-heading text-5xl font-semibold leading-[1.08] tracking-[-0.022em] text-balance md:text-6xl">
              Автомобили<br />в наличии
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Демонстрационный каталог автомобилей Laurent Motors — {cars.length}{" "}
              машин с пробегом и новых.
            </p>
            <a
              href="#catalog"
              className={buttonVariants({ variant: "default" }) + " mt-10 inline-flex h-14 w-fit items-center gap-2 rounded-full px-10 text-base font-medium shadow-lg shadow-black/10 transition hover:bg-primary/90 active:scale-[0.98]"}
            >
              Смотреть каталог
              <IconArrowDown className="size-5" />
            </a>

            <div className="mt-10 flex items-stretch gap-4">
              <div>
                <div className="font-sans text-2xl font-semibold tracking-[-0.01em]">
                  {cars.length}
                </div>
                <div className="text-sm text-muted-foreground">автомобилей</div>
              </div>
              <div className="border-l border-border pl-4">
                <div className="font-sans text-2xl font-semibold tracking-[-0.01em]">
                  {brandCount}
                </div>
                <div className="text-sm text-muted-foreground">марок</div>
              </div>
              <div className="border-l border-border pl-4">
                <div className="font-sans text-2xl font-semibold tracking-[-0.01em]">
                  от {minPriceFormatted} ₽
                </div>
                <div className="text-sm text-muted-foreground">
                  минимальная цена
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-64 min-h-[280px] overflow-hidden rounded-[18px] bg-muted md:h-80 lg:h-full">
              <Image
                src="/hero-car.jpg"
                alt="Porsche на дороге на закате"
                fill
                className="object-cover saturate-[1.28] brightness-[1.1] contrast-[1.05]"
                sizes="(min-width:1024px) 58vw, 100vw"
                priority
              />
              <div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-screen bg-[radial-gradient(ellipse_at_50%_60%,rgba(255,176,102,0.45),rgba(255,140,60,0.12)_45%,transparent_62%)]" />
            </div>
          </div>
        </div>
      </section>

      <section id="catalog">
        <Catalog cars={cars} />
      </section>

      <footer className="border-t border-black/10 bg-white text-muted-foreground">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-6 py-10 pb-24 md:flex-row md:items-end md:justify-between lg:px-10">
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
    </div>
  );
}