"use client";

import React, { useState, useEffect, useRef } from "react";
import { MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BlurFade } from "@/components/ui/blur-fade";
import { BlurText } from "@/components/ui/blur-text";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

export function Location() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setMapLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section id="localizacao" className="py-20 md:py-28 overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-5 md:px-8">
        <div className="md:col-span-2">
          <BlurFade inView delay={0.04}>
            <p className="eyebrow">Como chegar</p>
          </BlurFade>

          <BlurText
            as="h2"
            text="Na Zona Sul de Porto Velho"
            effect="blur"
            animateBy="words"
            direction="bottom"
            delay={45}
            stepDuration={0.3}
            blur={8}
            distance={20}
            className="mt-4 text-3xl font-medium text-primary md:text-4xl"
          />

          <BlurFade inView delay={0.14}>
            <address className="mt-6 flex gap-3 not-italic text-foreground">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.neighborhood}, {siteConfig.address.city} - {siteConfig.address.state}
                <br />
                CEP {siteConfig.address.zip}
              </span>
            </address>
            <p className="mt-3 pl-8 text-sm text-muted-foreground">
              {siteConfig.address.reference}
            </p>
          </BlurFade>

          <BlurFade inView delay={0.2}>
            <div className="mt-6">
              <InteractiveHoverButton
                href={siteConfig.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-primary/25 bg-card"
              >
                Abrir rota no mapa
              </InteractiveHoverButton>
            </div>
          </BlurFade>

          <BlurFade inView delay={0.26} offset={14}>
            <div
              id="horarios"
              className="mt-10 rounded-3xl border border-border/80 bg-card p-6 shadow-xs transition-shadow duration-300 hover:shadow-md"
            >
              <h3 className="flex items-center gap-2 font-sans text-base font-semibold tracking-normal text-foreground">
                <Clock className="size-5 text-accent shrink-0" aria-hidden="true" />
                Horários de atendimento
              </h3>
              <dl className="mt-4 divide-y divide-border text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">Segunda a sexta</dt>
                  <dd className="text-right font-medium">{siteConfig.openingHours.weekdays}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">Almoço</dt>
                  <dd className="font-medium">{siteConfig.openingHours.lunch}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">Sábado e domingo</dt>
                  <dd className="text-right font-medium">{siteConfig.openingHours.weekend}</dd>
                </div>
              </dl>
              <p className="mt-2 text-xs text-muted-foreground">
                {siteConfig.openingHours.note}
              </p>
            </div>
          </BlurFade>
        </div>

        <BlurFade
          inView
          delay={0.14}
          duration={0.6}
          offset={18}
          blur="8px"
          className="md:col-span-3"
        >
          <div
            ref={mapContainerRef}
            className="relative h-full min-h-80 overflow-hidden rounded-3xl bg-sand shadow-sm"
            id="lazy-map"
          >
            {mapLoaded ? (
              <iframe
                title="Mapa da Clínica Magna Odonto"
                src={siteConfig.maps.embedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-80 w-full border-0 transition-opacity duration-700 ease-out dark:brightness-90 dark:contrast-105"
              />
            ) : (
              <div className="grid h-full min-h-80 place-items-center text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <MapPin className="size-5 text-accent" />
                  Carregando mapa...
                </span>
              </div>
            )}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
