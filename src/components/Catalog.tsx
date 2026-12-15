"use client";

import { useMemo, useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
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
      <Card className="mb-8 p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="xl:col-span-2">
            <Label htmlFor="search">Поиск</Label>
            <div className="relative mt-2">
              <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Поиск: марка или модель"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="brand">Марка</Label>
            <Select value={brand} items={brandItems} onValueChange={(v) => setBrand(v ?? "all")}>
              <SelectTrigger id="brand" className="mt-2 w-full">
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
            <Label htmlFor="bodyType">Тип кузова</Label>
            <Select value={bodyType} items={bodyTypeItems} onValueChange={(v) => setBodyType(v ?? "all")}>
              <SelectTrigger id="bodyType" className="mt-2 w-full">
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
            <Label htmlFor="minPrice">Цена, ₽</Label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Input
                id="minPrice"
                type="number"
                min={0}
                placeholder="От, ₽"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <Input
                id="maxPrice"
                type="number"
                min={0}
                placeholder="До, ₽"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="minYear">Год от</Label>
            <Input
              id="minYear"
              type="number"
              placeholder="Например, 2021"
              value={minYear}
              onChange={(e) => setMinYear(e.target.value)}
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="sort">Сортировка</Label>
            <Select value={sort} items={sortItems} onValueChange={(v) => setSort(v ?? "default")}>
              <SelectTrigger id="sort" className="mt-2 w-full">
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
      </Card>

      {filtered.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground">
          По вашему запросу ничего не найдено
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </>
  );
}