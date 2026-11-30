"use client";

import React from "react";
import Image from "next/image";
import { Search, ShieldCheck, HeartHandshake } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BlurText } from "@/components/ui/blur-text";

const features = [
  {
    icon: Search,
    title: "Foco na causa raiz",
    desc: "Tratamos a origem do problema, não apenas o sintoma.",
  },
  {
    icon: ShieldCheck,
    title: "Prevenção",
    desc: "Cuidar antes de doer é o caminho mais simples para a saúde bucal.",
  },
  {
    icon: HeartHandshake,
    title: "Acolhimento",
    desc: "Um ambiente seguro e tranquilo, para uma experiência positiva.",
  },
];

export function About() {
  return (
    <section id="sobre" className="bg-secondary/60 py-20 md:py-28 overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:items-center md:px-8">
        <BlurFade inView delay={0.08} duration={0.6} offset={18} blur="8px">
          <div className="relative overflow-hidden rounded-3xl shadow-md shadow-primary/5">
            <Image
              src="/images/recepcao.webp"
              alt="Recepção acolhedora e moderna da clínica Magna Odonto"
              width={1040}
              height={780}
              loading="lazy"
              unoptimized
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
              className="aspect-[4/3] w-full object-cover contrast-[1.04] brightness-[1.02] saturate-[0.92]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-banner/10 mix-blend-color"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-banner/30 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
        </BlurFade>

        <div>
          <BlurFade inView delay={0.04}>
            <p className="eyebrow">Boas-vindas à Magna Odonto</p>
          </BlurFade>

          <BlurText
            as="h2"
            text="Atendimento de qualidade, com foco no que realmente importa: você."
            effect="blur"
            animateBy="words"
            direction="bottom"
            delay={45}
            stepDuration={0.3}
            blur={8}
            distance={20}
            className="mt-4 text-3xl font-medium leading-tight text-primary md:text-4xl"
          />

          <BlurFade inView delay={0.18} duration={0.5}>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Nosso propósito é proporcionar atendimento odontológico de alta qualidade com foco na causa raiz dos problemas, prevenção e bem-estar do paciente, em um ambiente acolhedor, seguro e confiável.
            </p>
          </BlurFade>

          <ul className="mt-8 grid gap-5 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={item.title}>
                  <BlurFade
                    inView
                    delay={0.22 + idx * 0.08}
                    duration={0.45}
                    offset={12}
                    className="group rounded-2xl p-3 -m-3 transition-colors duration-200 hover:bg-background/60"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-secondary text-accent transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 font-sans text-base font-semibold tracking-normal text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </BlurFade>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
