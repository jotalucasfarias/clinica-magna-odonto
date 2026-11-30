"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { BlurFade } from "@/components/ui/blur-fade";
import { BlurText } from "@/components/ui/blur-text";

export function Professional() {
  return (
    <section aria-labelledby="resp" className="bg-sand/60 py-20 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <BlurFade inView delay={0.04}>
          <p className="eyebrow">Responsável técnica</p>
        </BlurFade>

        <BlurText
          as="h2"
          id="resp"
          text={siteConfig.professional}
          align="center"
          effect="blur"
          animateBy="words"
          direction="bottom"
          delay={60}
          stepDuration={0.35}
          blur={8}
          distance={18}
          className="mt-4 text-4xl font-medium text-primary md:text-5xl"
        />

        <BlurFade inView delay={0.14}>
          <p className="mt-2 text-sm font-semibold tracking-widest text-muted-foreground">
            {siteConfig.cro}
          </p>
        </BlurFade>

        <BlurText
          as="blockquote"
          text="“Boas-vindas à Magna Odonto — transformamos a sua experiência odontológica em um momento positivo e seguro.”"
          align="center"
          effect="focus"
          animateBy="words"
          delay={35}
          stepDuration={0.35}
          blur={6}
          distance={0}
          className="mx-auto mt-8 max-w-2xl font-display text-xl italic leading-relaxed text-foreground md:text-2xl"
        />
      </div>
    </section>
  );
}
