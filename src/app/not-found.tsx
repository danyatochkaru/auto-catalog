import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24 text-center">
      <div className="mx-auto max-w-xl">
        <p className="font-heading text-sm font-semibold tracking-[0.22em] text-muted-foreground">
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.022em] text-balance sm:text-4xl">
          Страница не найдена
        </h1>
        <Link
          href="/#catalog"
          className={buttonVariants({ className: "mt-8 h-12 rounded-full px-7 text-base" })}
        >
          Перейти в каталог
          <IconArrowRight aria-hidden />
        </Link>
      </div>
    </main>
  );
}
