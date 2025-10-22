import { Section } from "@/components/shared/Section";

export default function AboutHero() {
  return (
    <Section className="text-center relative">
        <div className="absolute inset-0 h-full w-full animated-gradient opacity-20 -z-10" />
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl font-headline">
            We&apos;re on a Mission to Democratize Social Media Success
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Every creator and business deserves world-class social media tools. We&apos;re here to make that a reality.
        </p>
    </Section>
  )
}