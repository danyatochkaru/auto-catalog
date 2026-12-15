import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { IconArrowLeft } from "@tabler/icons-react";
import { cars } from "@/data/cars";
import { TestDriveForm } from "@/components/TestDriveForm";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = cars.find((c) => c.id === id);

  if (!car) {
    return { title: "Автомобиль не найден — Laurent Motors" };
  }

  return {
    title: `${car.brand} ${car.model} — Laurent Motors`,
    description: `${car.brand} ${car.model} ${car.year} за ${new Intl.NumberFormat("ru-RU").format(car.price)} ₽. Записаться на тест-драйв в Laurent Motors.`,
  };
}

function CarContent({ car }: { car: typeof cars[number] }) {
  const priceFormatted = new Intl.NumberFormat("ru-RU").format(car.price);
  const mileageFormatted =
    car.mileage === 0 ? "Новый" : `${new Intl.NumberFormat("ru-RU").format(car.mileage)} км`;
  const condition = car.mileage === 0 ? "Новый" : "С пробегом";

  return (
    <div className="mx-auto w-full max-w-[1400px] px-6 pb-20 pt-10 lg:px-10">
      <Link
        href="/#catalog"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <IconArrowLeft className="size-4" />
        Каталог
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-muted">
            <Image
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              fill
              priority
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <h1 className="text-4xl font-semibold tracking-[-0.022em] md:text-5xl">
            {car.brand} {car.model}
          </h1>

          <p className="mt-5 text-3xl font-semibold tabular-nums tracking-[-0.01em]">
            {priceFormatted} ₽
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-black/10 pt-8">
            <div>
              <dt className="text-sm text-muted-foreground">Год</dt>
              <dd className="mt-1 font-medium">{car.year}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Пробег</dt>
              <dd className="mt-1 font-medium">{mileageFormatted}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Тип кузова</dt>
              <dd className="mt-1 font-medium">{car.bodyType}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Топливо</dt>
              <dd className="mt-1 font-medium">{car.fuel}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Коробка передач</dt>
              <dd className="mt-1 font-medium">{car.transmission}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Состояние</dt>
              <dd className="mt-1 font-medium">{condition}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section id="test-drive" className="mt-20 scroll-mt-24">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-[-0.02em]">Тест-драйв</h2>
          <p className="mt-3 text-muted-foreground">
            Оставьте контакты — перезвоним и подтвердим время для {car.brand} {car.model}.
          </p>
          <TestDriveForm carName={`${car.brand} ${car.model}`} />
        </div>
      </section>
    </div>
  );
}

async function CarPageContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = cars.find((c) => c.id === id);

  if (!car) {
    notFound();
  }

  return <CarContent car={car} />;
}

export default function CarPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-10">Загрузка...</div>}>
      <CarPageContent params={params} />
    </Suspense>
  );
}