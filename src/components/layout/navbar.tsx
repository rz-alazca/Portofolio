"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { profileData } from "@/data/profile";
import { cn } from "cn";

const navLinks = [
  { label: "Tentang", href: "/#tentang" },
  { label: "Keahlian", href: "/#keahlian" },
  { label: "Proyek", href: "/#proyek" },
  { label: "Pengalaman", href: "/#pengalaman" },
  { label: "Kontak", href: "/#kontak" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold tracking-tight transition-opacity hover:opacity-85"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary font-mono text-xs font-bold text-primary-foreground">
            {profileData.monogram}
          </span>
          <span className="hidden text-sm sm:inline-block">
            {profileData.shortName}
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />

          <Link
            href={profileData.cvPath}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "hidden sm:inline-flex"
            )}
          >
            <FileText className="size-3.5" />
            Pratinjau CV
          </Link>

          <Link
            href="/#kontak"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "hidden md:inline-flex"
            )}
          >
            Hubungi Saya
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Buka menu navigasi"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>{profileData.shortName}</SheetTitle>
                <SheetDescription>{profileData.degree}</SheetDescription>
              </SheetHeader>
              <nav
                aria-label="Navigasi mobile"
                className="flex flex-col gap-1 px-4"
              >
                {navLinks.map((item) => (
                  <SheetClose
                    key={item.href}
                    render={
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                      />
                    }
                  >
                    {item.label}
                  </SheetClose>
                ))}
                <div className="mt-4 flex flex-col gap-2 border-t pt-4">
                  <Link
                    href={profileData.cvPath}
                    onClick={() => setOpen(false)}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    <FileText className="size-4" />
                    Pratinjau CV
                  </Link>
                  <Link
                    href="/#kontak"
                    onClick={() => setOpen(false)}
                    className={buttonVariants({ variant: "default" })}
                  >
                    Hubungi Saya
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
