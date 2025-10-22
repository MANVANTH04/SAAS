import { Button } from '@/components/ui/button';
import { Check, Rocket } from 'lucide-react';
import Link from 'next/link';

const trustPoints = [
  "14-day free trial",
  "Cancel anytime",
  "No setup fees",
  "24/7 support",
];

export default function FinalCta() {
  return (
    <section className="dark-gradient text-primary-foreground">
      <div className="container py-20 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl font-headline">
          Ready to 10x Your Social Media?
        </h2>
        <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
          Join 10,000+ creators who&apos;ve transformed their content strategy and are saving dozens of hours every week.
        </p>
        <Button size="lg" className="mt-8 bg-white text-primary hover:bg-gray-200" asChild>
          <Link href="/signup">
            <Rocket className="mr-2" />
            Join the Waitlist
          </Link>
        </Button>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {trustPoints.map((point) => (
            <div key={point} className="flex items-center gap-2 text-sm text-primary-foreground/70">
              <Check className="w-4 h-4 text-green-400" />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
