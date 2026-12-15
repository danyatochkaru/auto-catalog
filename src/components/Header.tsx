import { IconCar } from "@tabler/icons-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <IconCar className="size-6 text-primary" />
          <span className="font-heading text-lg font-bold tracking-wide">
            LAURENT MOTORS
          </span>
        </div>
        <nav className="flex items-center gap-6 text-sm font-medium">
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