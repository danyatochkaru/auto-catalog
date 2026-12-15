"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  IconAdjustmentsHorizontal,
  IconSearch,
  IconSearchOff,
  IconLayoutGrid,
  IconChevronDown,
  IconListDetails,
  IconTrendingDown,
  IconTrendingUp,
  IconSortDescending,
  IconSortAscending,
  IconX,
} from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CarCard } from "@/components/CarCard";
import { BodyTypeIcon } from "@/components/BodyTypeIcon";
import type { Car } from "@/data/cars";
import { cn } from "@/lib/utils";

const BRAND_LOGOS: Record<string, string> = {
  "BMW": "/logos/bmw.svg",
  "Mercedes-Benz": "/logos/mercedes.svg",
  "Audi": "/logos/audi.svg",
  "Toyota": "/logos/toyota.svg",
  "Volkswagen": "/logos/volkswagen.svg",
  "Tesla": "/logos/tesla.svg",
  "Porsche": "/logos/porsche.svg",
  "Ford": "/logos/ford.svg",
  "Volvo": "/logos/volvo.svg",
  "Land Rover": "/logos/land-rover.svg",
  "Hyundai": "/logos/hyundai.svg",
  "Kia": "/logos/kia.svg",
};



const SORT_OPTIONS = [
  { value: "default", label: "По умолчанию", Icon: IconListDetails },
  { value: "price-asc", label: "Сначала дешевле", Icon: IconTrendingDown },
  { value: "price-desc", label: "Сначала дороже", Icon: IconTrendingUp },
  { value: "year-desc", label: "Сначала новее", Icon: IconSortDescending },
  { value: "year-asc", label: "Сначала старше", Icon: IconSortAscending },
];

const MOBILE_FILTERS_QUERY = "(width < 48rem)";

function subscribeToMobileFilters(onChange: () => void) {
  const media = window.matchMedia(MOBILE_FILTERS_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function usesMobileFilters() {
  return window.matchMedia(MOBILE_FILTERS_QUERY).matches;
}

function carsWord(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return "автомобиль";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "автомобиля";
  return "автомобилей";
}

export function Catalog({ cars }: { cars: Car[] }) {
  const catalogRef = useRef<HTMLElement>(null);
  const filterTitleRef = useRef<HTMLHeadingElement>(null);
  const mobileFilters = useSyncExternalStore(subscribeToMobileFilters, usesMobileFilters, () => false);
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("all");
  const [bodyType, setBodyType] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minYear, setMinYear] = useState("");
  const [sort, setSort] = useState("default");
  const [brandOpen, setBrandOpen] = useState(false);
  const [bodyOpen, setBodyOpen] = useState(false);
  const [filterButtonVisible, setFilterButtonVisible] = useState(false);

  useEffect(() => {
    const catalog = catalogRef.current;
    if (!catalog) return;

    const mobile = window.matchMedia(MOBILE_FILTERS_QUERY);
    const scrollThreshold = 8;
    let lastScrollY = window.scrollY;

    const updateFilterButton = () => {
      if (!mobile.matches) return;

      const scrollY = window.scrollY;
      const { top, bottom } = catalog.getBoundingClientRect();
      if (top > 1 || bottom <= 0) {
        setFilterButtonVisible(false);
      } else if (top >= -scrollThreshold) {
        setFilterButtonVisible(true);
      } else {
        const distance = scrollY - lastScrollY;
        if (Math.abs(distance) < scrollThreshold) return;
        setFilterButtonVisible(distance < 0);
      }
      lastScrollY = scrollY;
    };

    const resetFilterPanel = () => {
      lastScrollY = window.scrollY;
      setFilterButtonVisible(false);
      setBrandOpen(false);
      setBodyOpen(false);
      updateFilterButton();
    };

    updateFilterButton();
    window.addEventListener("scroll", updateFilterButton, { passive: true });
    window.addEventListener("resize", updateFilterButton);
    mobile.addEventListener("change", resetFilterPanel);
    return () => {
      window.removeEventListener("scroll", updateFilterButton);
      window.removeEventListener("resize", updateFilterButton);
      mobile.removeEventListener("change", resetFilterPanel);
    };
  }, []);

  const brands = useMemo(() => [...new Set(cars.map((c) => c.brand))].sort(), [cars]);
  const bodyTypes = useMemo(
    () => [...new Set(cars.map((c) => c.bodyType))].sort(),
    [cars]
  );

  const sortItems = useMemo(
    () => SORT_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
    []
  );

  const filtered = useMemo(() => {
    let result = cars.filter((c) => {
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || `${c.brand} ${c.model}`.toLowerCase().includes(q);
      const matchesBrand = brand === "all" || c.brand === brand;
      const matchesBody = bodyType === "all" || c.bodyType === bodyType;
      const minP = parseFloat(minPrice);
      const matchesMinPrice = Number.isNaN(minP) || c.price >= minP;
      const maxP = parseFloat(maxPrice);
      const matchesMaxPrice = Number.isNaN(maxP) || c.price <= maxP;
      const minY = parseInt(minYear);
      const matchesYear = Number.isNaN(minY) || c.year >= minY;
      return (
        matchesQuery &&
        matchesBrand &&
        matchesBody &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesYear
      );
    });
    switch (sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "year-desc":
        result = [...result].sort((a, b) => b.year - a.year);
        break;
      case "year-asc":
        result = [...result].sort((a, b) => a.year - b.year);
        break;
      default:
        break;
    }
    return result;
  }, [cars, query, brand, bodyType, minPrice, maxPrice, minYear, sort]);

  const resetFilters = () => {
    setQuery("");
    setBrand("all");
    setBodyType("all");
    setMinPrice("");
    setMaxPrice("");
    setMinYear("");
    setSort("default");
  };

  const hasActiveFilters =
    query.trim() !== "" ||
    brand !== "all" ||
    bodyType !== "all" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    minYear !== "" ||
    sort !== "default";

  const filterFields = (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <div className="xl:col-span-2">
        <Label htmlFor="search" className="text-muted-foreground">Поиск</Label>
        <div className="relative mt-2">
          <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Поиск: марка или модель"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-11 rounded-full border-black/10 bg-white pl-10 text-foreground placeholder:text-[#86868B] [color-scheme:light]"
          />
        </div>
      </div>

      <div>
        <Label className="text-muted-foreground">Марка</Label>
        <Dialog open={brandOpen} onOpenChange={setBrandOpen}>
          <button
            type="button"
            onClick={() => setBrandOpen(true)}
            className="mt-2 flex min-h-11 w-full items-center justify-between rounded-full border border-black/10 bg-white px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex items-center gap-2">
              {brand !== "all" ? (
                <>
                  <Image
                    src={BRAND_LOGOS[brand] || "/logos/bmw.svg"}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5"
                  />
                  <span>{brand}</span>
                </>
              ) : (
                <>
                  <IconLayoutGrid className="size-4" />
                  <span>Все марки</span>
                </>
              )}
            </span>
            <IconChevronDown className="size-4 text-muted-foreground" />
          </button>
          <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-md grid-rows-[auto_auto_minmax(0,1fr)] gap-1 overflow-hidden rounded-[24px] p-0">
            <DialogTitle className="px-6 pt-6 text-lg font-semibold">Марка</DialogTitle>
            <DialogDescription className="px-6 pt-0 text-sm text-muted-foreground">
              Выберите марку из списка
            </DialogDescription>
            <div className="grid grid-cols-2 gap-2 overflow-y-auto overscroll-contain p-6 pt-4 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => { setBrand("all"); setBrandOpen(false); }}
                className={cn(
                  "flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-medium transition-colors",
                  brand === "all"
                    ? "border-primary bg-primary/10 text-foreground ring-1 ring-primary"
                    : "border-black/10 bg-white text-foreground hover:border-primary/40 hover:bg-accent"
                )}
              >
                <IconLayoutGrid className="size-7" />
                <span className="text-center leading-tight">Все марки</span>
              </button>
              {brands.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => { setBrand(b); setBrandOpen(false); }}
                  className={cn(
                    "flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-medium transition-colors",
                    brand === b
                      ? "border-primary bg-primary/10 text-foreground ring-1 ring-primary"
                      : "border-black/10 bg-white text-foreground hover:border-primary/40 hover:bg-accent"
                  )}
                >
                  <Image
                    src={BRAND_LOGOS[b] || "/logos/bmw.svg"}
                    alt=""
                    width={28}
                    height={28}
                    className="size-7"
                  />
                  <span className="text-center leading-tight">{b}</span>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div>
        <Label className="text-muted-foreground">Тип кузова</Label>
        <Dialog open={bodyOpen} onOpenChange={setBodyOpen}>
          <button
            type="button"
            onClick={() => setBodyOpen(true)}
            className="mt-2 flex min-h-11 w-full items-center justify-between rounded-full border border-black/10 bg-white px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex items-center gap-2">
              {bodyType !== "all" ? (
                <>
                  <BodyTypeIcon bodyType={bodyType} className="size-8" />
                  <span>{bodyType}</span>
                </>
              ) : (
                <>
                  <IconLayoutGrid className="size-4" />
                  <span>Все типы кузова</span>
                </>
              )}
            </span>
            <IconChevronDown className="size-4 text-muted-foreground" />
          </button>
          <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-md grid-rows-[auto_auto_minmax(0,1fr)] gap-1 overflow-hidden rounded-[24px] p-0">
            <DialogTitle className="px-6 pt-6 text-lg font-semibold">Тип кузова</DialogTitle>
            <DialogDescription className="px-6 pt-0 text-sm text-muted-foreground">
              Выберите тип кузова
            </DialogDescription>
            <div className="grid grid-cols-2 gap-2 overflow-y-auto overscroll-contain p-6 pt-4 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => { setBodyType("all"); setBodyOpen(false); }}
                className={cn(
                  "flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-medium transition-colors",
                  bodyType === "all"
                    ? "border-primary bg-primary/10 text-foreground ring-1 ring-primary"
                    : "border-black/10 bg-white text-foreground hover:border-primary/40 hover:bg-accent"
                )}
              >
                <IconLayoutGrid className="size-7" />
                <span className="text-center leading-tight">Все типы кузова</span>
              </button>
              {bodyTypes.map((bt) => (
                <button
                  key={bt}
                  type="button"
                  onClick={() => { setBodyType(bt); setBodyOpen(false); }}
                  className={cn(
                    "flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-sm font-medium transition-colors",
                    bodyType === bt
                      ? "border-primary bg-primary/10 text-foreground ring-1 ring-primary"
                      : "border-black/10 bg-white text-foreground hover:border-primary/40 hover:bg-accent"
                  )}
                >
                  <BodyTypeIcon bodyType={bt} className="size-12" />
                  <span className="text-center leading-tight">{bt}</span>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div>
        <Label htmlFor="minPrice" className="text-muted-foreground">Цена, ₽</Label>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Input
            id="minPrice"
            type="number"
            min={0}
            placeholder="От, ₽"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="min-h-11 rounded-full border-black/10 bg-white text-foreground placeholder:text-[#86868B] [color-scheme:light]"
          />
          <Input
            id="maxPrice"
            type="number"
            min={0}
            placeholder="До, ₽"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="min-h-11 rounded-full border-black/10 bg-white text-foreground placeholder:text-[#86868B] [color-scheme:light]"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="minYear" className="text-muted-foreground">Год от</Label>
        <Input
          id="minYear"
          type="number"
          min={1900}
          max={2026}
          placeholder="Например, 2021"
          value={minYear}
          onChange={(e) => setMinYear(e.target.value)}
          className="mt-2 min-h-11 rounded-full border-black/10 bg-white text-foreground placeholder:text-[#86868B] [color-scheme:light]"
        />
      </div>

      <div>
        <Label htmlFor="sort" className="text-muted-foreground">Сортировка</Label>
        <Select value={sort} items={sortItems} onValueChange={(v) => setSort(v ?? "default")}>
          <SelectTrigger id="sort" className="mt-2 min-h-11 w-full rounded-full border-black/10 bg-white text-foreground [color-scheme:light]">
            <span className="flex items-center gap-2">
              {(() => {
                const CurrentSortIcon = SORT_OPTIONS.find((o) => o.value === sort)?.Icon ?? IconListDetails;
                const currentLabel = SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "По умолчанию";
                return (
                  <>
                    <CurrentSortIcon className="size-4" />
                    <span>{currentLabel}</span>
                  </>
                );
              })()}
            </span>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} sideOffset={6} className="select-pop max-h-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border-black/10 bg-white p-1.5 text-foreground opacity-100 shadow-xl before:hidden">
            {SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} className="py-1.5 pl-2.5 pr-7 text-sm leading-5">
                <span className="flex items-center gap-2">
                  <opt.Icon className="size-4" />
                  {opt.label}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <div className="flex items-end">
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <IconX className="size-4" />
            Сбросить фильтры
          </button>
        </div>
      )}
    </div>
  );

  return (
    <section id="catalog" ref={catalogRef} tabIndex={-1}>
      {mobileFilters ? (
        <Dialog>
          <DialogTrigger
            render={<Button />}
            className={cn(
              "fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 min-h-11 gap-2 rounded-full px-5 shadow-lg shadow-black/15 transition-none motion-safe:transition-transform motion-safe:duration-200 md:hidden",
              !filterButtonVisible && "pointer-events-none translate-y-[calc(100%+1rem+env(safe-area-inset-bottom))]"
            )}
            onFocus={() => setFilterButtonVisible(true)}
          >
            <IconAdjustmentsHorizontal className="size-5" aria-hidden />
            Фильтры
          </DialogTrigger>
          <DialogContent
            className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-[24px] p-0"
            initialFocus={filterTitleRef}
          >
            <DialogTitle ref={filterTitleRef} tabIndex={-1} className="px-6 pt-6 pb-4 text-lg font-semibold outline-none">
              Фильтры
            </DialogTitle>
            <div className="overflow-y-auto overscroll-contain px-6 py-2">
              {filterFields}
            </div>
            <div className="border-t border-border px-6 py-4">
              <DialogClose
                render={<Button className="min-h-11 w-full rounded-full" />}
                onClick={() => catalogRef.current?.scrollIntoView()}
              >
                Показать результаты
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      ) : (
        <div className="top-0 z-30 hidden border-b border-black/10 bg-white/70 backdrop-blur-xl md:block lg:[@media(min-height:640px)]:sticky">
          <div className="mx-auto max-w-[1400px] px-6 py-6 lg:px-10">
            {filterFields}
          </div>
        </div>
      )}

      <div className="bg-[#F5F5F7]">
        <div className="mx-auto max-w-[1400px] px-6 py-14 lg:px-10">
          <p className="mb-8 text-base text-foreground">
            <span className="font-semibold">Найдено: {filtered.length}</span>{" "}
            <span className="text-muted-foreground">{carsWord(filtered.length)}</span>
          </p>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <IconSearchOff className="size-12 text-muted-foreground" strokeWidth={1.5} />
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.01em]">Ничего не нашлось</h3>
              <p className="mt-2 max-w-md text-muted-foreground">
                По заданным фильтрам автомобилей нет. Попробуйте изменить запрос или сбросить фильтры.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
              {filtered.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
