"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface InteractiveHoverBaseProps {
  children: React.ReactNode;
  className?: string;
  dotClassName?: string;
  hoverTextClassName?: string;
}

type InteractiveHoverButtonAsButton = InteractiveHoverBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type InteractiveHoverButtonAsAnchor = InteractiveHoverBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type InteractiveHoverButtonProps =
  | InteractiveHoverButtonAsButton
  | InteractiveHoverButtonAsAnchor;

export function InteractiveHoverButton({
  children,
  className,
  dotClassName,
  hoverTextClassName,
  ...props
}: InteractiveHoverButtonProps) {
  const baseClasses = cn(
    "group relative inline-flex w-auto cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border bg-background px-6 py-3.5 text-center text-sm font-semibold text-primary shadow-xs transition-shadow duration-300 hover:border-primary/40 hover:shadow-md hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    className
  );

  const innerContent = (
    <>
      <div className="flex items-center justify-center gap-2.5">
        <span
          aria-hidden="true"
          className={cn(
            "size-2 rounded-full bg-primary transition-all duration-300 group-hover:scale-[100.8]",
            dotClassName
          )}
        />
        <span className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </div>
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 z-10 flex translate-x-12 items-center justify-center gap-2 text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100",
          hoverTextClassName
        )}
      >
        <span>{children}</span>
        <ArrowRight className="size-4 shrink-0" />
      </div>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={baseClasses} {...anchorProps}>
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={baseClasses}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {innerContent}
    </button>
  );
}
