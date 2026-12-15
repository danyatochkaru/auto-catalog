import { IconCar } from "@tabler/icons-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-2">
          <IconCar className="size-6" />
          <span className="font-heading text-sm font-semibold tracking-[0.18em]">
            LAURENT MOTORS
          </span>
        </div>
        <nav className="flex items-center gap-8 text-sm font-medium">
          <a href="#catalog" className="transition-colors hover:text-primary">
            Каталог
          </a>
          <a href="#catalog" className="transition-colors hover:text-primary">
            Тест-драйв
          </a>
        </nav>
      </div>
    </header>
  );
}
