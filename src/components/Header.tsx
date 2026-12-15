"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [active, setActive] = useState<"home" | "catalog" | "test-drive">("home");

  useEffect(() => {
    const onScroll = () => {
      const cat = document.getElementById("catalog");
      const td = document.getElementById("test-drive");
      const y = window.scrollY;
      const catTop = cat ? cat.getBoundingClientRect().top + window.scrollY : 0;
      const tdTop = td ? td.getBoundingClientRect().top + window.scrollY : 0;
      if (td && y >= tdTop - 120) setActive("test-drive");
      else if (cat && y >= catTop - 120) setActive("catalog");
      else setActive("home");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex items-center justify-center px-3 sm:bottom-5">
      <nav className="pointer-events-auto">
        <div className="dock-in flex max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full border border-white/25 bg-[#14161A]/80 p-1.5 shadow-2xl shadow-black/25 backdrop-blur-xl">
          <a
            href="#catalog"
            onClick={() => setActive("catalog")}
            className={`flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 ${
              active === "catalog" ? "bg-white text-[#14161A] shadow" : "text-white/60 hover:text-white"
            }`}
          >
            Каталог
          </a>
          <a
            href="#test-drive"
            onClick={() => setActive("test-drive")}
            className={`flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 ${
              active === "test-drive" ? "bg-white text-[#14161A] shadow" : "text-white/60 hover:text-white"
            }`}
          >
            Тест-драйв
          </a>
        </div>
      </nav>
    </div>
  );
}