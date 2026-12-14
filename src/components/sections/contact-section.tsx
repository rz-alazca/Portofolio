"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profileData } from "@/data/profile";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations";
import { cn } from "cn";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const handleCopy = async (label: string, value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      toast.success(`${label} berhasil disalin.`);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      toast.error("Tidak dapat menyalin teks.");
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        toast.error(result.error ?? "Terjadi kesalahan saat mengirim pesan.");
        return;
      }

      toast.success(
        result.message ??
          "Pesan Anda berhasil dikirim. Terima kasih telah menghubungi!"
      );
      reset();
    } catch {
      toast.error("Koneksi gagal. Silakan coba beberapa saat lagi.");
    }
  };

  return (
    <section id="kontak" className="scroll-mt-20 border-t py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <Badge variant="outline" className="font-mono text-xs">
            05 / Kontak
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Mari Berkolaborasi
          </h2>
          <p className="text-muted-foreground">
            Silakan hubungi saya untuk peluang kerja, proyek pengembangan web,
            atau diskusi teknis melalui kontak langsung maupun formulir berikut.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <Card size="sm">
              <CardContent className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Mail className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold">E-mail</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {profileData.email}
                    </p>
                    {profileData.emailIsPlaceholder && (
                      <p className="text-[11px] text-amber-600 dark:text-amber-400">
                        Placeholder dari data.md — lengkapi sebelum deploy
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Salin alamat email"
                  onClick={() =>
                    handleCopy("E-mail", profileData.email, "email")
                  }
                >
                  {copiedField === "email" ? (
                    <Check className="size-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardContent className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Phone className="size-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold">Telepon / WhatsApp</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {profileData.phone}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Link
                        href={`https://wa.me/${profileData.whatsappNumber}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "xs" })
                        )}
                      >
                        <MessageSquare className="size-3" />
                        Chat WhatsApp
                      </Link>
                      <Link
                        href={`tel:${profileData.phone.replaceAll("-", "")}`}
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "xs" })
                        )}
                      >
                        Telepon Langsung
                      </Link>
                    </div>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Salin nomor telepon"
                  onClick={() =>
                    handleCopy("No. Telepon", profileData.phone, "phone")
                  }
                >
                  {copiedField === "phone" ? (
                    <Check className="size-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardContent className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="size-4" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold">Lokasi</p>
                  <p className="text-xs text-muted-foreground">
                    {profileData.fullAddress}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Kirim Pesan Langsung</CardTitle>
              <CardDescription>
                Lengkapi formulir di bawah ini. Pesan akan divalidasi secara
                otomatis sebelum dikirim.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input
                      id="name"
                      placeholder="Nama Anda atau Perusahaan"
                      aria-invalid={Boolean(errors.name)}
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">Alamat E-mail</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="subject">Subjek</Label>
                  <Input
                    id="subject"
                    placeholder="Contoh: Tawaran Kerja Full-Stack Developer"
                    aria-invalid={Boolean(errors.subject)}
                    {...register("subject")}
                  />
                  {errors.subject && (
                    <p className="text-xs text-destructive">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message">Pesan</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    placeholder="Tuliskan detail kebutuhan, posisi, atau proyek yang ingin didiskusikan..."
                    aria-invalid={Boolean(errors.message)}
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      Kirim Pesan
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
