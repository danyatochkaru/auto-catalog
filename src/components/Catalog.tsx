"use client";

import { useMemo, useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CarCard } from "@/components/CarCard";
import type { Car } from "@/data/cars";

export function Catalog({ cars }: { cars: Car[] }) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("all");
  const [bodyType, setBodyType] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minYear, setMinYear] = useState("");
  const [sort, setSort] = useState("default");

  const brands = useMemo(() => [...new Set(cars.map((c) => c.brand))].sort(), [cars]);
  const bodyTypes = useMemo(
    () => [...new Set(cars.map((c) => c.bodyType))].sort(),
    [cars]
  );

  const brandItems = useMemo(
    () => [
      { value: "all", label: "Все марки" },
      ...brands.map((b) => ({ value: b, label: b })),
    ],
    [brands]
  );

  const bodyTypeItems = useMemo(
    () => [
      { value: "all", label: "Все типы кузова" },
      ...bodyTypes.map((bt) => ({ value: bt, label: bt })),
    ],
    [bodyTypes]
  );

  const sortItems = useMemo(
    () => [
      { value: "default", label: "По умолчанию" },
      { value: "price-asc", label: "Сначала дешевле" },
      { value: "price-desc", label: "Сначала дороже" },
      { value: "year-desc", label: "Сначала новее" },
      { value: "year-asc", label: "Сначала старше" },
    ],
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

  return (
    <>
      <div className="bg-[#14161A] text-white">
        <div className="mx-auto max-w-[1400px] px-6 py-6 lg:px-10">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="xl:col-span-2">
              <Label htmlFor="search" className="text-white/60">Поиск</Label>
              <div className="relative mt-2">
                <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/50" />
                <Input
                  id="search"
                  placeholder="Поиск: марка или модель"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="rounded-md border-white/15 bg-white/10 pl-10 text-white placeholder:text-white/40 [color-scheme:dark]"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="brand" className="text-white/60">Марка</Label>
              <Select value={brand} items={brandItems} onValueChange={(v) => setBrand(v ?? "all")}>
                <SelectTrigger id="brand" className="mt-2 w-full rounded-md border-white/15 bg-white/10 text-white [color-scheme:dark]">
                  <SelectValue placeholder="Все марки" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все марки</SelectItem>
                  {brands.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="bodyType" className="text-white/60">Тип кузова</Label>
              <Select value={bodyType} items={bodyTypeItems} onValueChange={(v) => setBodyType(v ?? "all")}>
                <SelectTrigger id="bodyType" className="mt-2 w-full rounded-md border-white/15 bg-white/10 text-white [color-scheme:dark]">
                  <SelectValue placeholder="Все типы кузова" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все типы кузова</SelectItem>
                  {bodyTypes.map((bt) => (
                    <SelectItem key={bt} value={bt}>
                      {bt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="minPrice" className="text-white/60">Цена, ₽</Label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Input
                  id="minPrice"
                  type="number"
                  min={0}
                  placeholder="От, ₽"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="rounded-md border-white/15 bg-white/10 text-white placeholder:text-white/40 [color-scheme:dark]"
                />
                <Input
                  id="maxPrice"
                  type="number"
                  min={0}
                  placeholder="До, ₽"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="rounded-md border-white/15 bg-white/10 text-white placeholder:text-white/40 [color-scheme:dark]"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="minYear" className="text-white/60">Год от</Label>
              <Input
                id="minYear"
                type="number"
                placeholder="Например, 2021"
                value={minYear}
                onChange={(e) => setMinYear(e.target.value)}
                className="mt-2 rounded-md border-white/15 bg-white/10 text-white placeholder:text-white/40 [color-scheme:dark]"
              />
            </div>

            <div>
              <Label htmlFor="sort" className="text-white/60">Сортировка</Label>
              <Select value={sort} items={sortItems} onValueChange={(v) => setSort(v ?? "default")}>
                <SelectTrigger id="sort" className="mt-2 w-full rounded-md border-white/15 bg-white/10 text-white [color-scheme:dark]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">По умолчанию</SelectItem>
                  <SelectItem value="price-asc">Сначала дешевле</SelectItem>
                  <SelectItem value="price-desc">Сначала дороже</SelectItem>
                  <SelectItem value="year-desc">Сначала новее</SelectItem>
                  <SelectItem value="year-asc">Сначала старше</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 py-14 lg:px-10">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            По вашему запросу ничего не найдено
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
