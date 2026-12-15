import { cars } from "@/data/cars";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center justify-center gap-8 px-8 py-32">
        <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
          Auto Catalog
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Этап 1 завершён: scaffold и данные готовы.
        </p>
        <p className="text-zinc-500 dark:text-zinc-500">
          Машин в каталоге: {cars.length}
        </p>
      </main>
    </div>
  );
}