"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CvButton } from "@/components/cv-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/data/profile";

const navItems = [
  { id: "tentang", label: "Tentang" },
  { id: "proyek", label: "Proyek" },
  { id: "pengalaman", label: "Pengalaman" },
  { id: "keahlian", label: "Keahlian" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "kontak", label: "Kontak" },
];

/** Bagian terakhir yang sudah melewati garis baca di 40% tinggi layar. */
function findActiveSection() {
  const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  // Bagian terakhir bisa terlalu pendek untuk mencapai garis baca.
  if (isAtBottom) return navItems[navItems.length - 1].id;

  const readingLine = window.innerHeight * 0.4;
  const passed = navItems.filter(({ id }) => {
    const section = document.getElementById(id);
    return section !== null && section.getBoundingClientRect().top <= readingLine;
  });
  return (passed.at(-1) ?? navItems[0]).id;
}

function useActiveSection() {
  const [activeId, setActiveId] = useState(navItems[0].id);

  useEffect(() => {
    const update = () => setActiveId(findActiveSection());
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return activeId;
}

export function Header() {
  const activeId = useActiveSection();
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card">
      <div className="mx-auto flex min-h-16 max-w-[78rem] flex-wrap items-center gap-x-1 px-4 sm:px-6">
        <a href="#tentang" className="mr-auto flex min-h-11 items-center text-lg font-extrabold tracking-tight">
          <span className="sm:hidden" aria-hidden="true">
            Luthfi N.
          </span>
          <span className="max-sm:sr-only">{profile.name}</span>
        </a>

        <nav
          id="menu"
          aria-label="Navigasi utama"
          className={`${isOpen ? "block" : "hidden"} order-last w-full pb-3 lg:order-none lg:mr-3 lg:block lg:w-auto lg:pb-0 noscript:block`}
        >
          <ul className="flex flex-col lg:flex-row">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={activeId === id ? "true" : undefined}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 font-medium text-soft hover:text-accent aria-[current]:bg-accent-soft aria-[current]:text-accent lg:min-h-10 lg:text-[0.9375rem]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle />
        <CvButton className="max-[22rem]:px-2.5" />
        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Menu"
          aria-expanded={isOpen}
          aria-controls="menu"
          onClick={() => setIsOpen(!isOpen)}
          className="-mr-2 grid size-11 place-items-center rounded-xl lg:hidden noscript:hidden"
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
