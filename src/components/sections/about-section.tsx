"use client";

import { Check, Copy, Mail, MapPin, Phone, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { profileData } from "@/data/profile";

export function AboutSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      toast.success(`${label} berhasil disalin ke clipboard.`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      toast.error("Gagal menyalin ke clipboard.");
    }
  };

  return (
    <section id="tentang" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <Badge variant="outline" className="font-mono text-xs">
            01 / Tentang Saya
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Profil Profesional &amp; Biodata
          </h2>
          <p className="text-muted-foreground">
            Mengenal latar belakang pendidikan terapan, prinsip kerja, serta
            ringkasan informasi pribadi.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            {profileData.bio.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}

            <div className="grid gap-3 pt-4 sm:grid-cols-2">
              <Card size="sm" className="bg-muted/30">
                <CardContent className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <User className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Pendidikan Vokasi</p>
                    <p className="text-xs text-muted-foreground">
                      {profileData.degree} dengan pendekatan terapan &amp; siap
                      produksi.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card size="sm" className="bg-muted/30">
                <CardContent className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Berbasis di Purwokerto</p>
                    <p className="text-xs text-muted-foreground">
                      Tersedia untuk kerja di lokasi (Purwokerto) maupun remote.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Kartu Informasi Pribadi</CardTitle>
              <CardDescription>
                Data diri terstruktur berdasarkan catatan profil resmi.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="ringkas" className="w-full">
                <TabsList className="mb-4 grid w-full grid-cols-2">
                  <TabsTrigger value="ringkas">Ringkasan Publik</TabsTrigger>
                  <TabsTrigger value="lengkap">Biodata CV</TabsTrigger>
                </TabsList>

                <TabsContent value="ringkas" className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Nama Lengkap</span>
                    <span className="text-right font-medium">
                      {profileData.fullName}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Domisili</span>
                    <span className="text-right font-medium">
                      {profileData.city}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Usia</span>
                    <span className="text-right font-medium">
                      {profileData.age}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Mail className="size-3.5" />
                      E-mail
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-medium">
                        {profileData.email}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Salin email"
                        onClick={() =>
                          handleCopy("E-mail", profileData.email, "email")
                        }
                      >
                        {copiedKey === "email" ? (
                          <Check className="size-3 text-emerald-500" />
                        ) : (
                          <Copy className="size-3" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Phone className="size-3.5" />
                      No. Telepon
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-medium">
                        {profileData.phone}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Salin nomor telepon"
                        onClick={() =>
                          handleCopy("No. Telepon", profileData.phone, "phone")
                        }
                      >
                        {copiedKey === "phone" ? (
                          <Check className="size-3 text-emerald-500" />
                        ) : (
                          <Copy className="size-3" />
                        )}
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="lengkap" className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">
                      Tempat, Tgl Lahir
                    </span>
                    <span className="text-right font-medium">
                      {profileData.birthPlace}, {profileData.birthDate}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Jenis Kelamin</span>
                    <span className="text-right font-medium">
                      {profileData.gender}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Status</span>
                    <span className="text-right font-medium">
                      {profileData.maritalStatus}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Agama</span>
                    <span className="text-right font-medium">
                      {profileData.religion}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-start justify-between gap-4">
                    <span className="shrink-0 text-muted-foreground">
                      Alamat
                    </span>
                    <span className="text-right font-medium">
                      {profileData.fullAddress}
                    </span>
                  </div>
                </TabsContent>
              </Tabs>

              {profileData.emailIsPlaceholder && (
                <p className="mt-4 rounded-lg border border-dashed bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                  Catatan konfigurasi: Perbarui{" "}
                  <code className="font-mono text-foreground">
                    [EMAIL_ADDRESS]
                  </code>{" "}
                  di{" "}
                  <code className="font-mono text-foreground">
                    src/data/profile.ts
                  </code>{" "}
                  dengan email aktif sebelum publikasi.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
