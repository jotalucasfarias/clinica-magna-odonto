"use client";

import React from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SPRINGS } from "@/config/motion";
import { BlurFade } from "@/components/ui/blur-fade";
import { BlurText } from "@/components/ui/blur-text";
import { Particles } from "@/components/ui/particles";

export function Cta() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28 overflow-hidden">
      <BlurFade inView delay={0.08} duration={0.6} offset={18} blur="8px">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-banner px-6 py-16 text-center text-banner-foreground dark:border dark:border-primary/20 md:px-16 md:py-20 shadow-xl shadow-primary/15">
          <Particles
            className="absolute inset-0 opacity-55"
            quantity={45}
            ease={60}
            staticity={45}
            size={0.5}
            color="#ffffff"
          />

          <div className="relative z-10">
            <BlurText
              as="h2"
              text="Pronto para cuidar do seu sorriso?"
              align="center"
              effect="blur"
              animateBy="words"
              direction="bottom"
              delay={50}
              stepDuration={0.32}
              blur={8}
              distance={20}
              className="text-3xl font-medium leading-tight md:text-5xl"
            />
            <BlurFade inView delay={0.16}>
              <p className="mx-auto mt-5 max-w-xl text-banner-foreground/85 leading-relaxed">
                Entre em contato pelo WhatsApp e converse com nossa equipe sobre uma avaliação.
              </p>
            </BlurFade>
            <BlurFade inView delay={0.24}>
              <div className="mt-9">
                <motion.a
                  href={siteConfig.whatsappLinks.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRINGS.button}
                  className="inline-flex items-center justify-center gap-2 rounded-full font-semibold bg-whatsapp text-whatsapp-foreground shadow-lg shadow-whatsapp/25 hover:shadow-xl hover:shadow-whatsapp/35 hover:brightness-105 px-8 py-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <WhatsAppIcon className="size-5 fill-current" />
                  Conversar no WhatsApp
                  <span className="sr-only">(abre o WhatsApp em nova aba)</span>
                </motion.a>
              </div>
            </BlurFade>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
