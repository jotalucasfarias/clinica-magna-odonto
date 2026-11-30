"use client";

import React from "react";
import Image from "next/image";
import { Clock } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { EASING, SPRINGS } from "@/config/motion";
import { scrollToSection } from "@/lib/scroll";
import { BlurFade } from "@/components/ui/blur-fade";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { Particles } from "@/components/ui/particles";
import { Highlighter } from "@/components/ui/highlighter";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-24 md:pt-28">
      {/* Atmosfera sutil de partículas em tom azul clínico */}
      <Particles
        className="absolute inset-0 -z-10 opacity-50 dark:opacity-55"
        quantity={36}
        ease={70}
        staticity={65}
        size={0.55}
        color="#5c90cf"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 md:grid-cols-12 md:px-8 md:pb-24">
        <div className="md:col-span-6 lg:col-span-5">
          <BlurFade delay={0.02} duration={0.45}>
            <p className="eyebrow">
              Clínica odontológica · Porto Velho
            </p>
          </BlurFade>

          <BlurFade delay={0.1} duration={0.55} offset={12}>
            <h1 className="mt-5 text-4xl font-medium leading-[1.05] text-primary sm:text-5xl lg:text-6xl">
              Cuidados odontológicos{" "}
              <Highlighter
                action="underline"
                color="var(--accent)"
                strokeWidth={2.2}
                animationDuration={700}
                iterations={2}
                padding={2}
                delay={550}
              >
                <em className="font-normal text-accent">simplificados</em>
              </Highlighter>{" "}
              para todos.
            </h1>
          </BlurFade>

          <BlurFade delay={0.2} duration={0.5} offset={10}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Transformamos a sua experiência odontológica em um momento positivo e seguro, com atenção à causa de cada problema.
            </p>
          </BlurFade>

          <BlurFade delay={0.28} duration={0.5} offset={10}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <motion.a
                href={siteConfig.whatsappLinks.general}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1.5, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRINGS.button}
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold bg-whatsapp text-whatsapp-foreground shadow-lg shadow-whatsapp/25 hover:shadow-xl hover:shadow-whatsapp/35 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <WhatsAppIcon className="size-5 fill-current" />
                Agendar avaliação pelo WhatsApp
                <span className="sr-only">(abre o WhatsApp em nova aba)</span>
              </motion.a>
              <InteractiveHoverButton
                href="#tratamentos"
                onClick={(e) => scrollToSection(e, "tratamentos")}
              >
                Ver tratamentos
              </InteractiveHoverButton>
            </div>
          </BlurFade>

          <BlurFade delay={0.36} duration={0.45}>
            <p className="mt-8 text-sm text-muted-foreground">
              Responsável técnica:{" "}
              <strong className="font-semibold text-foreground">
                {siteConfig.professional}
              </strong>{" "}
              · {siteConfig.cro}
            </p>
          </BlurFade>
        </div>

        <div className="relative md:col-span-6 lg:col-span-7">
          <div className="relative overflow-hidden rounded-[2rem] md:rounded-tl-[8rem] shadow-xl shadow-primary/5">
            <Image
              src="/images/clinica.webp"
              alt="Consultório odontológico da clínica Magna Odonto equipado para atendimentos"
              width={1040}
              height={780}
              priority
              fetchPriority="high"
              unoptimized
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 620px"
              className="aspect-[4/5] w-full object-cover object-[25%_center] md:aspect-[5/5] lg:aspect-[6/5] contrast-[1.04] brightness-[1.02] saturate-[0.92]"
            />
            {/* Tonalização e harmonia de cores com a identidade da clínica */}
            <div
              className="pointer-events-none absolute inset-0 bg-banner/10 mix-blend-color"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-banner/40 via-banner/5 to-transparent"
              aria-hidden="true"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.55, ease: EASING.smoothOut, delay: 0.35 }}
            className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-card/95 backdrop-blur-md p-4 shadow-xl shadow-primary/10 sm:left-8 border border-border/50"
          >
            <Clock className="size-5 text-accent shrink-0" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-semibold text-foreground">Seg a sex</p>
              <p className="text-muted-foreground">08h–11h30 · 14h–18h</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
