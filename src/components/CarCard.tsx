import Image from "next/image";
import Link from "next/link";
import { IconCalendar, IconGauge } from "@tabler/icons-react";
import type { Car } from "@/data/cars";
import { Reveal } from "@/components/Reveal";

export function CarCard({ car }: { car: Car }) {
  const priceFormatted = new Intl.NumberFormat("ru-RU").format(car.price);
  const mileageFormatted =
    car.mileage === 0 ? "Новый" : `${new Intl.NumberFormat("ru-RU").format(car.mileage)} км`;

  return (
    <Reveal>
      <article className="group">
        <Link href={`/car/${car.id}`} className="block">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-muted">
            <Image
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              fill
              className="car-photo object-cover"
              sizes="(min-width:768px) 50vw, 100vw"
            />
          </div>
        </Link>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div>
            <h3 className="text-[22px] font-semibold tracking-[-0.01em]">
              <Link href={`/car/${car.id}`} className="hover:underline underline-offset-4">
                {car.brand} {car.model}
              </Link>
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <IconCalendar className="size-4" />
                {car.year}
              </span>
              <span className="flex items-center gap-1">
                <IconGauge className="size-4" />
                {mileageFormatted}
              </span>
              <span>{car.bodyType}</span>
              <span>{car.fuel}</span>
              <span>{car.transmission}</span>
            </div>
          </div>

          <div className="shrink-0 font-sans text-2xl font-semibold whitespace-nowrap tabular-nums tracking-[-0.01em] sm:text-right">
            {priceFormatted} ₽
          </div>
        </div>
      </article>
    </Reveal>
  );
}
