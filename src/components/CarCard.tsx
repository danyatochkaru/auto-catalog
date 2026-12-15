import Image from "next/image";
import { IconCalendar, IconGauge, IconGasStation } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Car } from "@/data/cars";

export function CarCard({ car }: { car: Car }) {
  const priceFormatted = new Intl.NumberFormat("ru-RU").format(car.price);

  return (
    <article>
      <Card className="overflow-hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="p-4">
          <h3 className="mb-2 font-heading text-lg font-semibold">
            {car.brand} {car.model}
          </h3>
          <div className="mb-3 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <IconCalendar className="size-4" />
              <span>{car.year}</span>
            </div>
            <div className="flex items-center gap-1">
              <IconGauge className="size-4" />
              <span>{car.mileage === 0 ? "Новый" : `${new Intl.NumberFormat("ru-RU").format(car.mileage)} км`}</span>
            </div>
          </div>
          <div className="mb-3 text-2xl font-bold">
            {priceFormatted} ₽
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{car.bodyType}</Badge>
            <Badge variant="secondary">
              <IconGasStation className="mr-1 size-3" />
              {car.fuel}
            </Badge>
            <Badge variant="secondary">{car.transmission}</Badge>
          </div>
        </div>
      </Card>
    </article>
  );
}