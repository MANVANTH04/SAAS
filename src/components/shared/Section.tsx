import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  title?: string;
  subtitle?: string;
  titleClassName?: string;
  subtitleClassName?: string;
};

export function Section({ children, className, id, title, subtitle, titleClassName, subtitleClassName }: SectionProps) {
  return (
    <section id={id} className={cn("container py-16 sm:py-20 md:py-24", className)}>
      {(title || subtitle) && (
        <div className="mb-12 max-w-3xl mx-auto text-center">
          {title && (
            <h2 className={cn("text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-headline", titleClassName)}>
              {title}
            </h2>
          )}
          {subtitle && (
            <p className={cn("mt-4 text-lg text-muted-foreground", subtitleClassName)}>
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
