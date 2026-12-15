import { cars } from "@/data/cars";
import { Header } from "@/components/Header";
import { CarCard } from "@/components/CarCard";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <section className="flex flex-col items-center justify-center gap-6 px-4 py-16 text-center">
        <h1 className="font-heading text-4xl font-bold tracking-tight">
          Автомобили в наличии
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Демонстрационный каталог: 15 автомобилей с пробегом и новых.
        </p>
        <div className="text-sm font-medium text-muted-foreground">
          {cars.length} автомобилей
        </div>
        <a href="#catalog" className={buttonVariants({ variant: "default" })}>
          Смотреть каталог
        </a>
      </section>

      <section id="catalog" className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      <footer className="bg-[#14161A] py-8 text-center text-sm text-zinc-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 font-heading font-semibold text-white">
            Laurent Motors
          </div>
          <p>Демонстрационные данные. Фото: Unsplash.</p>
          <p className="mt-1">© 2026 Laurent Motors</p>
        </div>
      </footer>
    </div>
  );
}