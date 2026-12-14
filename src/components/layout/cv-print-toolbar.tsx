"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export function CvPrintToolbar() {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-4 print:hidden">
      <Link href="/" className={buttonVariants({ variant: "outline", size: "sm" })}>
        <ArrowLeft className="size-4" />
        Kembali ke Portofolio
      </Link>
      <Button type="button" size="sm" onClick={() => window.print()}>
        <Printer className="size-4" />
        Cetak / Simpan PDF
      </Button>
    </div>
  );
}
