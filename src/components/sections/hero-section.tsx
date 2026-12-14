"use client";

import Nexa, { type NexaCharacter, type NexaStat } from "@/components/ui/nexa-canvas-hero";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { skillCategories } from "@/data/skills";

const CHARACTER: NexaCharacter = {
  src: "/images/nexa-character.svg",
  width: 1200,
  height: 1100,
  accentMaskSrc: "/images/nexa-accent-mask.svg",
  pupilSrc: "/images/nexa-pupil.svg",
  alt: `Ilustrasi karakter interaktif ${profileData.fullName}`,
  eyes: [
    {
      id: "left",
      box: [508, 250, 566, 294],
      rest: [537, 272],
      iris: 24,
      outline: [
        [512, 272],
        [524, 256],
        [537, 252],
        [550, 256],
        [562, 272],
        [550, 286],
        [537, 288],
        [524, 286],
      ],
    },
    {
      id: "right",
      box: [634, 250, 692, 294],
      rest: [663, 272],
      iris: 24,
      outline: [
        [638, 272],
        [650, 256],
        [663, 252],
        [676, 256],
        [688, 272],
        [676, 286],
        [663, 288],
        [650, 286],
      ],
    },
  ],
};

const totalSkills = skillCategories.reduce(
  (sum, category) => sum + category.items.length,
  0
);

const HERO_STATS: NexaStat[] = [
  {
    id: "projects",
    icon: "folder",
    label: "Proyek",
    value: `${String(projectsData.length).padStart(2, "0")}+`,
    caption: "Studi kasus web & API",
  },
  {
    id: "skills",
    icon: "calendar",
    label: "Keahlian",
    value: `${String(totalSkills).padStart(2, "0")}+`,
    caption: "Stack Next.js & tools",
  },
  {
    id: "location",
    icon: "globe",
    label: "Domisili",
    value: "21",
    caption: "Tahun • Purwokerto, ID",
  },
];

export function HeroSection() {
  return (
    <Nexa
      id="beranda"
      title={"HABIB\nRIZIQ"}
      craftLabel={`${profileData.degree} —`}
      disciplines={[
        "Full-Stack Web",
        "Next.js & TypeScript",
        "UI/UX Systems",
      ]}
      description={`${profileData.fullName} — ${profileData.tagline}`}
      primaryAction={{ label: "Lihat Proyek", href: "#proyek" }}
      secondaryAction={{ label: "Hubungi Saya", href: "#kontak" }}
      stats={HERO_STATS}
      canvasLabel="Habib Ahmad Riziq, S.Tr.Kom • Purwokerto"
      greeting="Halo, saya {name}!"
      character={CHARACTER}
      viewportHeight="calc(100dvh - 64px)"
      displayFontFamily="var(--font-sans), ui-sans-serif, system-ui, sans-serif"
      bodyFontFamily="var(--font-sans), ui-sans-serif, system-ui, sans-serif"
    />
  );
}
