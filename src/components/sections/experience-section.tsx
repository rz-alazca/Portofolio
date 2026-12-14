"use client";

import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { experienceData } from "@/data/experience";
import type { ExperienceItem } from "@/types/portfolio";

function TimelineList({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-border">
      {items.map((item) => (
        <div key={item.id} className="relative pl-11">
          <span
            aria-hidden="true"
            className="absolute top-1.5 left-0 flex size-8 items-center justify-center rounded-full border bg-background text-primary shadow-xs"
          >
            {item.type === "education" ? (
              <GraduationCap className="size-4" />
            ) : (
              <Briefcase className="size-4" />
            )}
          </span>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="font-mono text-xs">
                    {item.period}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {item.type === "education" ? "Pendidikan" : "Pengalaman"}
                  </Badge>
                </div>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="size-3.5" />
                  {item.location}
                </span>
              </div>
              <CardTitle className="pt-1 text-lg">{item.title}</CardTitle>
              <CardDescription className="font-medium text-foreground/80">
                {item.organization}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <ul className="list-disc space-y-1 pl-4 text-muted-foreground">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}

export function ExperienceSection() {
  const workItems = experienceData.filter((item) => item.type === "experience");
  const educationItems = experienceData.filter(
    (item) => item.type === "education"
  );

  return (
    <section
      id="pengalaman"
      className="scroll-mt-20 border-t bg-muted/20 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <Badge variant="outline" className="font-mono text-xs">
            04 / Pengalaman &amp; Pendidikan
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Rekam Jejak Akademik &amp; Karier
          </h2>
          <p className="text-muted-foreground">
            Perjalanan pendidikan Sarjana Terapan Komputer (S.Tr.Kom) serta
            pengalaman pengembangan perangkat lunak.
          </p>
        </div>

        <Tabs defaultValue="semua" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="semua">Semua</TabsTrigger>
            <TabsTrigger value="pengalaman">Pengalaman</TabsTrigger>
            <TabsTrigger value="pendidikan">Pendidikan</TabsTrigger>
          </TabsList>

          <TabsContent value="semua">
            <TimelineList items={experienceData} />
          </TabsContent>
          <TabsContent value="pengalaman">
            <TimelineList items={workItems} />
          </TabsContent>
          <TabsContent value="pendidikan">
            <TimelineList items={educationItems} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
