import Image from "next/image";

const FILES: Record<string, string> = {
  "Седан": "/body-icons/ref-sedan.png",
  "Хэтчбек": "/body-icons/ref-hatchback.png",
  "Кроссовер": "/body-icons/ref-crossover.png",
  "Купе": "/body-icons/ref-coupe.png",
  "Внедорожник": "/body-icons/ref-offroad.png",
  "Универсал": "/body-icons/wagon.png",
  "Кабриолет": "/body-icons/ref-convertible.png",
};

export function BodyTypeIcon({ bodyType, className }: { bodyType: string; className?: string }) {
  return (
    <Image
      src={FILES[bodyType] || FILES["Седан"]}
      alt=""
      width={96}
      height={44}
      className={`${className ?? ""} object-contain`}
    />
  );
}
