import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { PlayCircle, CheckCircle2, Bot, Twitter, Linkedin, Facebook, Instagram, Rocket } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const socialIcons = [
  { icon: Twitter, className: 'top-1/4 left-1/4 animate-[bounce_6s_ease-in-out_infinite]' },
  { icon: Linkedin, className: 'top-1/2 right-1/4 animate-[bounce_7s_ease-in-out_infinite]' },
  { icon: Facebook, className: 'bottom-1/4 left-1/3 animate-[bounce_8s_ease-in-out_infinite]' },
  { icon: Instagram, className: 'bottom-1/3 right-1/3 animate-[bounce_9s_ease-in-out_infinite]' },
];

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'dashboard-mockup');

  return (
    <section className="relative w-full overflow-hidden">
      <div className="absolute inset-0 animated-gradient -z-10" />
      {socialIcons.map((item, index) => (
        <item.icon key={index} className={cn("absolute text-white/20 h-16 w-16", item.className)} strokeWidth={1}/>
      ))}
      <div className="container pt-24 pb-12 sm:pt-32 sm:pb-24 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl font-headline">
            AI-Powered Social Media Management That Actually Works
          </h1>
          <p className="mt-6 text-lg text-white/80">
            Generate, schedule, and analyze months of content in minutes. Join 10,000+ creators who&apos;ve 10x&apos;d their engagement.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/signup">
                <Rocket className="mr-2" />
                Join the Waitlist
              </Link>
            </Button>
          </div>
          <div className="mt-8 flex justify-center items-center gap-x-6 gap-y-2 flex-wrap text-sm text-white/60">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>Be the first to know</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>Exclusive early access</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>No spam, ever</span>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <Card className="relative max-w-5xl mx-auto p-2 border-primary/20 shadow-2xl shadow-primary/20 glassmorphism">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1200}
                height={800}
                className="rounded-md"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
            <div className="absolute bottom-4 right-4 hidden sm:flex gap-4">
              <div className="bg-background/80 backdrop-blur-sm rounded-lg px-4 py-2 text-center shadow-lg">
                <p className="font-bold text-2xl text-primary">50K+</p>
                <p className="text-sm text-muted-foreground">posts generated</p>
              </div>
              <div className="bg-background/80 backdrop-blur-sm rounded-lg px-4 py-2 text-center shadow-lg">
                <p className="font-bold text-2xl text-primary">2M+</p>
                <p className="text-sm text-muted-foreground">engagements driven</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
