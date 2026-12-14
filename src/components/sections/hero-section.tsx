"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { profileData } from "@/data/profile";
import { cn } from "cn";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b bg-gradient-to-b from-muted/40 via-background to-background"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.25fr_0.75fr] md:py-24">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs">
              <span className="size-2 rounded-full bg-emerald-500" />
              {profileData.availability}
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <MapPin className="size-3.5" />
              {profileData.city}
            </span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
              {profileData.degree}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {profileData.fullName}
            </h1>
            <p className="text-lg font-medium text-muted-foreground sm:text-xl">
              {profileData.role}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            {profileData.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/#proyek"
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              Lihat Proyek
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/#kontak"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <Mail className="size-4" />
              Hubungi Saya
            </Link>
            <Link
              href={profileData.cvPath}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "text-muted-foreground hover:text-foreground"
              )}
            >
              <FileText className="size-4" />
              Pratinjau CV
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
        >
          <Card className="overflow-hidden border-border/80 bg-card/70 shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4 size-36 overflow-hidden rounded-2xl border bg-muted sm:size-44">
                  <Image
                    src={profileData.avatarUrl}
                    alt={`Foto profil ${profileData.fullName}`}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <p className="font-semibold tracking-tight">
                  {profileData.shortName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {profileData.role}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t pt-5 text-center">
                {profileData.highlights.map((item) => (
                  <div key={item.label} className="space-y-0.5">
                    <p className="font-mono text-xs font-semibold text-foreground">
                      {item.value}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
