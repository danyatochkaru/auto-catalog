"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { IconCircleCheck } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FieldErrors = {
  name?: string;
  phone?: string;
  date?: string;
};

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) return true;
  if (digits.length === 10) return true;
  return false;
}

function formatPhone(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("8")) digits = "7" + digits.slice(1);
  if (digits.length === 0) return "";
  if (!digits.startsWith("7")) digits = "7" + digits;
  digits = digits.slice(0, 11);
  const rest = digits.slice(1);
  let result = "+7";
  if (rest.length > 0) result += ` (${rest.slice(0, 3)}`;
  if (rest.length > 3) result += `) ${rest.slice(3, 6)}`;
  if (rest.length > 6) result += `-${rest.slice(6, 8)}`;
  if (rest.length > 8) result += `-${rest.slice(8, 10)}`;
  return result;
}

function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const fieldClass = (hasError?: string) =>
  cn(
    "min-h-12 rounded-full border-black/10 bg-white px-5 text-foreground placeholder:text-[#86868B] [color-scheme:light]",
    hasError && "border-red-400",
  );

export function TestDriveForm({ carName }: { carName: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const today = todayISO();
  const formattedDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        weekday: "long",
      })
    : "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Укажите ваше имя";
    }
    if (!isValidPhone(phone)) {
      nextErrors.phone = "Укажите телефон полностью, например: +7 (999) 123-45-67";
    }
    if (!date) {
      nextErrors.date = "Выберите дату тест-драйва";
    } else if (date < today) {
      nextErrors.date = "Дата не может быть в прошлом";
    }
    if (nextErrors.name || nextErrors.phone || nextErrors.date) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setPhone("");
    setDate("");
    setErrors({});
  }

  if (submitted) {
    return (
      <div className="mt-10 flex flex-col items-center rounded-[24px] border border-black/10 bg-white px-6 py-12 text-center">
        <IconCircleCheck className="size-12 text-primary" strokeWidth={1.5} />
        <h3 className="mt-5 text-2xl font-semibold tracking-[-0.01em]">
          Спасибо{name.trim() ? `, ${name.trim()}` : ""}! Мы перезвоним
        </h3>
        <p className="mt-3 max-w-md text-muted-foreground">
          Подтвердим тест-драйв {carName} на {formattedDate} по телефону{" "}
          <span className="whitespace-nowrap">{phone}</span>.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-8 inline-flex min-h-11 items-center rounded-full border border-black/15 px-6 text-sm font-medium transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Отправить ещё одну заявку
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-5 sm:grid-cols-2">
      <div>
        <Label htmlFor="td-name">Ваше имя</Label>
        <Input
          id="td-name"
          type="text"
          autoComplete="name"
          placeholder="Как к вам обращаться?"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          aria-invalid={!!errors.name}
          className={cn(fieldClass(errors.name), "mt-2")}
        />
        {errors.name ? (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="td-phone">Телефон</Label>
        <Input
          id="td-phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+7 (___) ___-__-__"
          value={phone}
          onChange={(event) => {
            setPhone(formatPhone(event.target.value));
            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
          }}
          aria-invalid={!!errors.phone}
          className={cn(fieldClass(errors.phone), "mt-2")}
        />
        {errors.phone ? (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2">
        <Label htmlFor="td-date">Дата тест-драйва</Label>
        <Input
          id="td-date"
          type="date"
          min={today}
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
            if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
          }}
          aria-invalid={!!errors.date}
          className={cn(fieldClass(errors.date), "mt-2 max-w-sm")}
        />
        {errors.date ? (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {errors.date}
          </p>
        ) : null}
      </div>

      <div className="pt-2 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
        >
          Записаться на тест-драйв
        </button>
        <p className="mt-4 text-xs text-muted-foreground">
          Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
        </p>
      </div>
    </form>
  );
}
