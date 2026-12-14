import type { Metadata } from "next";
import { CvPrintToolbar } from "@/components/layout/cv-print-toolbar";
import { Separator } from "@/components/ui/separator";
import { experienceData } from "@/data/experience";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: `Curriculum Vitae ${profileData.fullName} — ${profileData.role}`,
};

export default function CvPage() {
  const educationList = experienceData.filter(
    (item) => item.type === "education"
  );
  const experienceList = experienceData.filter(
    (item) => item.type === "experience"
  );

  return (
    <div className="min-h-screen bg-muted/30 py-8 px-4 print:bg-white print:p-0">
      <article className="mx-auto max-w-4xl rounded-xl border bg-background p-6 shadow-sm sm:p-10 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        <CvPrintToolbar />

        <header className="space-y-2 border-b pb-6">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {profileData.fullName}
          </h1>
          <p className="text-base font-medium text-muted-foreground">
            {profileData.role} • {profileData.degree}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {profileData.tagline}
          </p>
        </header>

        <section className="py-5">
          <h2 className="mb-3 text-sm font-bold tracking-wider uppercase text-foreground">
            Data Pribadi
          </h2>
          <dl className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            <div className="flex justify-between gap-4 border-b border-dashed py-1">
              <dt className="text-muted-foreground">Nama Lengkap</dt>
              <dd className="text-right font-medium">{profileData.fullName}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-dashed py-1">
              <dt className="text-muted-foreground">Tempat, Tanggal Lahir</dt>
              <dd className="text-right font-medium">
                {profileData.birthPlace}, {profileData.birthDate}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-dashed py-1">
              <dt className="text-muted-foreground">Umur</dt>
              <dd className="text-right font-medium">{profileData.age}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-dashed py-1">
              <dt className="text-muted-foreground">Jenis Kelamin</dt>
              <dd className="text-right font-medium">{profileData.gender}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-dashed py-1">
              <dt className="text-muted-foreground">Status</dt>
              <dd className="text-right font-medium">
                {profileData.maritalStatus}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-dashed py-1">
              <dt className="text-muted-foreground">Agama</dt>
              <dd className="text-right font-medium">{profileData.religion}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-dashed py-1">
              <dt className="text-muted-foreground">E-mail</dt>
              <dd className="text-right font-mono text-xs font-medium">
                {profileData.email}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-dashed py-1">
              <dt className="text-muted-foreground">No. Telepon</dt>
              <dd className="text-right font-mono text-xs font-medium">
                {profileData.phone}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-dashed py-1 sm:col-span-2">
              <dt className="shrink-0 text-muted-foreground">Alamat</dt>
              <dd className="text-right font-medium">
                {profileData.fullAddress}
              </dd>
            </div>
          </dl>
        </section>

        <Separator />

        <section className="py-5">
          <h2 className="mb-3 text-sm font-bold tracking-wider uppercase text-foreground">
            Pendidikan
          </h2>
          <div className="space-y-4">
            {educationList.map((edu) => (
              <div key={edu.id} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">{edu.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {edu.organization} — {edu.location}
                </p>
                <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                  {edu.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        <section className="py-5">
          <h2 className="mb-3 text-sm font-bold tracking-wider uppercase text-foreground">
            Pengalaman
          </h2>
          <div className="space-y-4">
            {experienceList.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">{exp.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {exp.organization} — {exp.location}
                </p>
                <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        <section className="py-5">
          <h2 className="mb-3 text-sm font-bold tracking-wider uppercase text-foreground">
            Keahlian Teknis
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {skillCategories.map((category) => (
              <div key={category.key} className="space-y-1">
                <h3 className="text-sm font-semibold">{category.label}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {category.items.map((item) => item.name).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        <section className="pt-5">
          <h2 className="mb-3 text-sm font-bold tracking-wider uppercase text-foreground">
            Proyek Pilihan
          </h2>
          <div className="space-y-3">
            {projectsData.slice(0, 3).map((project) => (
              <div key={project.id} className="space-y-0.5 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">{project.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.techStack.join(" • ")}
                  </span>
                </div>
                <p className="text-muted-foreground">{project.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
