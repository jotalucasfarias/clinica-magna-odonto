"use client";

import React from "react";
import {
  Sparkles,
  ShieldCheck,
  Smile,
  HeartHandshake,
  Stethoscope,
  Award,
} from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { scrollToSection } from "@/lib/scroll";

const items = [
  { label: "Ortodontia", icon: Sparkles },
  { label: "Implantes Dentários", icon: ShieldCheck },
  { label: "Clínica Geral & Prevenção", icon: Stethoscope },
  { label: "Endodontia (Canal)", icon: HeartHandshake },
  { label: "Próteses Dentárias", icon: Smile },
  { label: "Gengivoplastia", icon: Sparkles },
  { label: "Clareamento Dental", icon: Award },
  { label: "Limpeza Profunda", icon: ShieldCheck },
];

export function SpecialtiesMarquee() {
  return (
    <section
      aria-label="Especialidades e diferenciais da clínica"
      className="relative overflow-hidden border-y border-border/60 bg-background py-4"
    >
      <Marquee pauseOnHover className="[--duration:34s] [--gap:1.25rem]">
        {items.map(({ label, icon: Icon }) => (
          <a
            key={label}
            href="#tratamentos"
            onClick={(e) => scrollToSection(e, "tratamentos")}
            className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card px-4 py-2 text-xs font-semibold tracking-wide text-primary shadow-2xs transition-all duration-200 hover:border-accent/50 hover:bg-secondary/80 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
          >
            <Icon className="size-3.5 text-accent shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </Marquee>

      {/* Soft horizontal edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent sm:w-28"
      />
    </section>
  );
}
