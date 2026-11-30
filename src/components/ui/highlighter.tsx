"use client";

import React, { useEffect, useRef } from "react";
import { useInView } from "motion/react";
import { annotate } from "rough-notation";
import { type RoughAnnotation } from "rough-notation/lib/model";

type AnnotationAction =
  | "highlight"
  | "underline"
  | "box"
  | "circle"
  | "strike-through"
  | "crossed-off"
  | "bracket";

interface HighlighterProps {
  children: React.ReactNode;
  action?: AnnotationAction;
  color?: string;
  strokeWidth?: number;
  animationDuration?: number;
  iterations?: number;
  padding?: number;
  multiline?: boolean;
  isView?: boolean;
  delay?: number;
}

export function Highlighter({
  children,
  action = "underline",
  color = "var(--accent)",
  strokeWidth = 2,
  animationDuration = 650,
  iterations = 2,
  padding = 2,
  multiline = true,
  isView = false,
  delay = 0,
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null);

  const isInView = useInView(elementRef, {
    once: true,
    margin: "-10%",
  });

  const shouldShow = !isView || isInView;

  useEffect(() => {
    const element = elementRef.current;
    let annotation: RoughAnnotation | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let showTimer: ReturnType<typeof setTimeout> | null = null;

    if (shouldShow && element) {
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const currentAnnotation = annotate(element, {
        type: action,
        color,
        strokeWidth,
        animate: !prefersReducedMotion,
        animationDuration,
        iterations,
        padding,
        multiline,
      });
      annotation = currentAnnotation;

      const triggerShow = () => {
        currentAnnotation.show();
      };

      if (delay > 0 && !prefersReducedMotion) {
        showTimer = setTimeout(triggerShow, delay);
      } else {
        triggerShow();
      }

      resizeObserver = new ResizeObserver(() => {
        if (currentAnnotation.isShowing()) {
          currentAnnotation.hide();
          currentAnnotation.show();
        }
      });

      resizeObserver.observe(element);
      resizeObserver.observe(document.body);
    }

    return () => {
      if (showTimer) clearTimeout(showTimer);
      annotation?.remove();
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [
    shouldShow,
    action,
    color,
    strokeWidth,
    animationDuration,
    iterations,
    padding,
    multiline,
    delay,
  ]);

  return (
    <span ref={elementRef} className="relative inline-block bg-transparent">
      {children}
    </span>
  );
}
