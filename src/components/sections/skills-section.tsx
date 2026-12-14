"use client";

import { Code2, Database, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { skillCategories } from "@/data/skills";
import type { SkillCategoryKey } from "@/types/portfolio";

function getCategoryIcon(key: SkillCategoryKey) {
  switch (key) {
    case "frontend":
      return <Code2 className="size-4" />;
    case "backend":
      return <Database className="size-4" />;
    case "tools":
      return <Wrench className="size-4" />;
  }
}

export function SkillsSection() {
  return (
    <section id="keahlian" className="scroll-mt-20 border-t bg-muted/20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <Badge variant="outline" className="font-mono text-xs">
            02 / Keahlian &amp; Tech Stack
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Teknologi yang Dikuasai
          </h2>
          <p className="text-muted-foreground">
            Pengelompokan kemampuan teknis dari pengembangan antarmuka hingga
            integrasi backend dan alur deployment.
          </p>
        </div>

        <Tabs defaultValue="frontend" className="w-full">
          <TabsList className="mb-6 flex h-auto w-full flex-wrap justify-start gap-1 sm:w-fit">
            {skillCategories.map((category) => (
              <TabsTrigger
                key={category.key}
                value={category.key}
                className="gap-1.5 px-3 py-1.5"
              >
                {getCategoryIcon(category.key)}
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {skillCategories.map((category) => (
            <TabsContent key={category.key} value={category.key} className="space-y-6">
              <p className="text-sm text-muted-foreground">{category.summary}</p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((skill) => (
                  <Card key={skill.name} size="sm" className="h-full">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-base">{skill.name}</CardTitle>
                        <Badge variant="secondary" className="font-mono text-[11px]">
                          {skill.level}
                        </Badge>
                      </div>
                      <CardDescription className="text-xs leading-relaxed">
                        {skill.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0" />
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
