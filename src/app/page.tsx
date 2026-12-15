import Image from "next/image";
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

      <section className="mx-auto max-w-[1400px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <h1 className="font-heading text-5xl font-medium leading-[1.05] tracking-tight md:text-6xl">
              Автомобили в наличии
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Демонстрационный каталог автомобилей Laurent Motors — {cars.length}{" "}
              машин с пробегом и новых.
            </p>
            <a
              href="#catalog"
              className={buttonVariants({ variant: "default" }) + " mt-8 w-fit rounded-md"}
            >
              Смотреть каталог
            </a>

            <div className="mt-10 flex items-stretch gap-4">
              <div>
                <div className="font-heading text-2xl font-medium">
                  {cars.length}
                </div>
                <div className="text-sm text-muted-foreground">автомобилей</div>
              </div>
              <div className="border-l border-border pl-4">
                <div className="font-heading text-2xl font-medium">
                  {brandCount}
                </div>
                <div className="text-sm text-muted-foreground">марок</div>
              </div>
              <div className="border-l border-border pl-4">
                <div className="font-heading text-2xl font-medium">
                  от {minPriceFormatted} ₽
                </div>
                <div className="text-sm text-muted-foreground">
                  минимальная цена
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-64 min-h-[280px] overflow-hidden rounded-none bg-muted md:h-80 lg:h-full">
              <Image
                src={cars[0].image}
                alt={`${cars[0].brand} ${cars[0].model}`}
                fill
                className="object-cover"
                sizes="(min-width:1024px) 58vw, 100vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section id="catalog">
        <Catalog cars={cars} />
      </section>

      <footer className="bg-[#14161A] text-white/70">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-6 py-10 md:flex-row md:items-end md:justify-between lg:px-10">
          <div>
            <div className="font-heading text-sm tracking-[0.18em] text-white">
              LAURENT MOTORS
            </div>
            <p className="mt-1">Демонстрационные данные. Фото: Wikimedia Commons.</p>
          </div>
          <p className="text-sm text-white/50">© 2026 Laurent Motors</p>
        </div>
      </footer>
    </div>
  );
}
