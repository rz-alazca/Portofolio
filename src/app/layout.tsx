import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { profileData } from "@/data/profile";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profileData.fullName} — ${profileData.role}`,
    template: `%s | ${profileData.shortName}`,
  },
  description: profileData.tagline,
  keywords: [
    "Habib Ahmad Riziq",
    "S.Tr.Kom",
    "Portofolio",
    "Web Developer Purwokerto",
    "Next.js Developer",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  authors: [{ name: profileData.fullName }],
  creator: profileData.fullName,
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: `${profileData.fullName} — ${profileData.role}`,
    description: profileData.tagline,
    siteName: `Portofolio ${profileData.shortName}`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/15 selection:text-primary">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
