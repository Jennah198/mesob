"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Flower } from "./flower";
import { SearchDialog } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { href: "/course", label: "Course" },
  { href: "/weight", label: "Weight" },
  { href: "/world", label: "World table" },
  { href: "/recipes", label: "Recipes" },
  { href: "/foods", label: "Foods" },
  { href: "/diseases", label: "Diseases" },
  { href: "/plate", label: "Plate" },
  { href: "/calculators", label: "Calculators" },
  { href: "/plan", label: "Plan" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // navigating closes the menu

  const links = LINKS.map((l) => (
    <Link
      key={l.href}
      href={l.href}
      aria-current={pathname === l.href ? "page" : pathname.startsWith(`${l.href}/`) ? "true" : undefined}
      className="row text-soft hover:text-ink aria-[current]:text-ink aria-[current]:bg-raised flex min-h-11 items-center px-3 whitespace-nowrap xl:min-h-9"
    >
      {l.label}
    </Link>
  ));

  return (
    <header className="bg-ground sticky top-0 z-30 border-b">
      <div className="wrap flex h-16 items-center gap-1">
        <Link href="/" className="mr-auto flex min-h-11 items-center gap-2.5 text-lg font-semibold">
          <Flower filled={Array(6).fill(true)} className="size-7" />
          Mesob
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 text-[0.9375rem] xl:flex">
          {links}
        </nav>
        <SearchDialog />
        <ThemeToggle />
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="row text-soft grid size-11 place-items-center xl:hidden"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? <X className="size-[1.125rem]" aria-hidden /> : <Menu className="size-[1.125rem]" aria-hidden />}
          <span className="sr-only">Menu</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="flex flex-col border-t px-3 py-2 xl:hidden">
          {links}
        </nav>
      )}
    </header>
  );
}
