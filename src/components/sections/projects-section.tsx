"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Eye } from "lucide-react";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { projectsData } from "@/data/projects";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { cn } from "cn";

const categories: ProjectCategory[] = [
  "Semua",
  "Web App",
  "UI/UX",
  "API/Backend",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Semua");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "Semua"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section id="proyek" className="scroll-mt-20 border-t py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <Badge variant="outline" className="font-mono text-xs">
              03 / Proyek Unggulan
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Karya &amp; Studi Kasus
            </h2>
            <p className="text-muted-foreground">
              Pilihan proyek pengembangan web, desain antarmuka, dan layanan
              API. Data contoh dapat disesuaikan langsung pada{" "}
              <code className="font-mono text-xs text-foreground">
                src/data/projects.ts
              </code>
              .
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map((category) => (
              <Button
                key={category}
                type="button"
                size="sm"
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="flex flex-col overflow-hidden pt-0">
              <div className="relative aspect-video w-full overflow-hidden border-b bg-muted">
                <Image
                  src={project.image}
                  alt={`Preview ${project.title}`}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <Badge variant="secondary" className="backdrop-blur-xs">
                    {project.category}
                  </Badge>
                  {project.isSample && (
                    <Badge
                      variant="outline"
                      className="bg-background/85 font-mono text-[11px] backdrop-blur-xs"
                    >
                      Contoh
                    </Badge>
                  )}
                </div>
                <span className="absolute top-3 right-3 rounded-md bg-background/85 px-2 py-0.5 font-mono text-[11px] font-medium backdrop-blur-xs">
                  {project.year}
                </span>
              </div>

              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
                <CardDescription className="line-clamp-2 text-sm leading-relaxed">
                  {project.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="font-mono text-[11px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setSelectedProject(project)}
                >
                  <Eye className="size-3.5" />
                  Detail Studi Kasus
                </Button>

                <div className="flex items-center gap-1.5">
                  {project.repoUrl && (
                    <Link
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={buttonVariants({
                        variant: "ghost",
                        size: "sm",
                      })}
                    >
                      <GitHubIcon className="size-3.5" />
                      Kode
                    </Link>
                  )}
                  {project.demoUrl && (
                    <Link
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" })
                      )}
                    >
                      Demo
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  )}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        <Dialog
          open={Boolean(selectedProject)}
          onOpenChange={(open) => {
            if (!open) setSelectedProject(null);
          }}
        >
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
            {selectedProject && (
              <>
                <DialogHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">
                      {selectedProject.category}
                    </Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {selectedProject.year}
                    </span>
                  </div>
                  <DialogTitle className="text-xl">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription>
                    {selectedProject.summary}
                  </DialogDescription>
                </DialogHeader>

                <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
                  <Image
                    src={selectedProject.image}
                    alt={`Detail ${selectedProject.title}`}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-4 text-sm">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-foreground">
                      Permasalahan
                    </h3>
                    <p className="leading-relaxed text-muted-foreground">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <Separator />

                  <div className="space-y-1">
                    <h3 className="font-semibold text-foreground">
                      Pendekatan &amp; Solusi
                    </h3>
                    <p className="leading-relaxed text-muted-foreground">
                      {selectedProject.solution}
                    </p>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">
                      Hasil &amp; Dampak
                    </h3>
                    <ul className="space-y-1.5">
                      {selectedProject.impact.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-muted-foreground"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedProject.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="font-mono text-[11px]"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <DialogFooter showCloseButton>
                  {selectedProject.repoUrl && (
                    <Link
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={buttonVariants({ variant: "outline" })}
                    >
                      <GitHubIcon className="size-4" />
                      Source Code
                    </Link>
                  )}
                  {selectedProject.demoUrl && (
                    <Link
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={buttonVariants({ variant: "default" })}
                    >
                      Kunjungi Demo
                      <ArrowUpRight className="size-4" />
                    </Link>
                  )}
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
