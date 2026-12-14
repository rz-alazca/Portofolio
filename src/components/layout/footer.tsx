import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { Separator } from "@/components/ui/separator";
import { profileData } from "@/data/profile";

function getSocialIcon(icon: string) {
  switch (icon) {
    case "github":
      return <GitHubIcon className="size-4" />;
    case "linkedin":
      return <LinkedInIcon className="size-4" />;
    case "phone":
      return <Phone className="size-4" />;
    default:
      return <Mail className="size-4" />;
  }
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-primary font-mono text-xs font-bold text-primary-foreground">
                {profileData.monogram}
              </span>
              <span className="font-semibold tracking-tight">
                {profileData.fullName}
              </span>
            </div>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" />
              {profileData.city}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <Link href="/#tentang" className="hover:text-foreground">
              Tentang
            </Link>
            <Link href="/#keahlian" className="hover:text-foreground">
              Keahlian
            </Link>
            <Link href="/#proyek" className="hover:text-foreground">
              Proyek
            </Link>
            <Link href="/#pengalaman" className="hover:text-foreground">
              Pengalaman
            </Link>
            <Link href="/#kontak" className="hover:text-foreground">
              Kontak
            </Link>
            <Link href={profileData.cvPath} className="hover:text-foreground">
              CV
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {profileData.socials.map((social) => {
              const isExternal = social.href.startsWith("http");
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer noopener" : undefined}
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {getSocialIcon(social.icon)}
                </Link>
              );
            })}
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 {profileData.fullName}. Seluruh hak cipta dilindungi.</p>
          <p>
            Dibangun dengan Next.js, Tailwind CSS, dan shadcn/ui.
          </p>
        </div>
      </div>
    </footer>
  );
}
