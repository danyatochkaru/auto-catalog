"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { IconCalendar, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const dateLabel = new Intl.DateTimeFormat("ru-RU", { dateStyle: "full" });
const monthLabel = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric" });

function moveMonth(date: Date, offset: number) {
  const month = new Date(date.getFullYear(), date.getMonth() + offset, 1);
  const lastDay = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  month.setDate(Math.min(date.getDate(), lastDay));
  return month;
}

type TestDriveDatePickerProps = {
  id: string;
  value: Date | null;
  error?: string;
  className?: string;
  onSelect: (date: Date) => void;
};

export function TestDriveDatePicker({ id, value, error, className, onSelect }: TestDriveDatePickerProps) {
  const [activeDate, setActiveDate] = useState<Date | null>(null);
  const [today, setToday] = useState<Date | null>(null);
  const activeDay = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);

  useLayoutEffect(() => {
    if (moveFocus.current) {
      activeDay.current?.focus();
      moveFocus.current = false;
    }
  }, [activeDate]);

  const month = activeDate && new Date(activeDate.getFullYear(), activeDate.getMonth(), 1);
  const canGoBack = month && today
    ? new Date(month.getFullYear(), month.getMonth(), 0) >= today
    : false;
  const firstDay = month ? (month.getDay() + 6) % 7 : 0;
  const daysInMonth = month ? new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate() : 0;
  const weeks = Math.ceil((firstDay + daysInMonth) / 7);

  function changeMonth(offset: number) {
    if (!activeDate || !today) return;
    const next = moveMonth(activeDate, offset);
    setActiveDate(next < today ? today : next);
  }

  function handleDayKeyDown(event: KeyboardEvent<HTMLButtonElement>, day: Date) {
    if (!today) return;
    const weekday = (day.getDay() + 6) % 7;
    const offsets: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
      Home: -weekday,
      End: 6 - weekday,
    };
    const offset = offsets[event.key];
    let next: Date;

    if (event.key === "PageUp" || event.key === "PageDown") {
      next = moveMonth(day, event.key === "PageUp" ? -1 : 1);
    } else if (typeof offset === "number") {
      next = new Date(day.getFullYear(), day.getMonth(), day.getDate() + offset);
    } else {
      return;
    }

    event.preventDefault();
    if (next < today) next = today;
    if (next.getTime() === day.getTime()) return;
    moveFocus.current = true;
    setActiveDate(next);
  }

  return (
    <Dialog onOpenChange={(open) => {
      if (open) {
        const now = new Date();
        const currentDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        setToday(currentDate);
        setActiveDate(value && value >= currentDate ? value : currentDate);
      }
    }}>
      <DialogTrigger
        id={id}
        type="button"
        aria-labelledby={`${id}-label ${id}-value`}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={Boolean(error)}
        className={cn(
          "mt-2 flex w-full max-w-sm items-center justify-between gap-3 border text-left text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
      >
        <span id={`${id}-value`} className={cn(!value && "text-muted-foreground")}>
          {value ? value.toLocaleDateString("ru-RU") : "Выберите дату"}
        </span>
        <IconCalendar className="size-4 shrink-0" aria-hidden />
      </DialogTrigger>
      <DialogContent
        className="max-h-[calc(100dvh-2rem)] gap-4 overflow-y-auto rounded-[24px] p-4 sm:max-w-sm sm:p-6"
        initialFocus={activeDay}
      >
        <DialogTitle className="pr-10 text-lg font-semibold">Дата тест-драйва</DialogTitle>
        {month && (
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Предыдущий месяц"
                aria-disabled={!canGoBack}
                className="aria-disabled:opacity-40"
                onClick={() => {
                  if (canGoBack) changeMonth(-1);
                }}
              >
                <IconChevronLeft aria-hidden />
              </Button>
              <p id={`${id}-month`} aria-live="polite" className="font-medium first-letter:uppercase">
                {monthLabel.format(month)}
              </p>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Следующий месяц"
                onClick={() => changeMonth(1)}
              >
                <IconChevronRight aria-hidden />
              </Button>
            </div>
            <table aria-labelledby={`${id}-month`} className="w-full table-fixed text-center">
              <thead>
                <tr>
                  {weekdays.map((day) => <th key={day} scope="col" className="pb-2 text-xs font-medium text-muted-foreground">{day}</th>)}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: weeks }, (_, week) => (
                  <tr key={week}>
                    {weekdays.map((weekday, index) => {
                      const number = week * 7 + index - firstDay + 1;
                      if (number < 1 || number > daysInMonth) return <td key={weekday} />;

                      const day = new Date(month.getFullYear(), month.getMonth(), number);
                      const selected = day.getTime() === value?.getTime();
                      const current = today !== null && day.getTime() === today.getTime();
                      const active = day.getTime() === activeDate?.getTime();

                      return (
                        <td key={weekday} className="p-0.5">
                          <DialogClose
                            ref={active ? activeDay : undefined}
                            type="button"
                            tabIndex={active ? 0 : -1}
                            disabled={!today || day < today}
                            aria-label={dateLabel.format(day)}
                            aria-current={current ? "date" : undefined}
                            aria-pressed={selected}
                            className={cn(
                              "mx-auto grid aspect-square w-full max-w-11 place-items-center rounded-full tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:text-muted-foreground/50",
                              selected ? "bg-primary font-semibold text-primary-foreground" : "enabled:hover:bg-accent",
                              current && !selected && "ring-1 ring-inset ring-primary/40",
                            )}
                            onKeyDown={(event) => handleDayKeyDown(event, day)}
                            onClick={() => onSelect(day)}
                          >
                            {number}
                          </DialogClose>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
