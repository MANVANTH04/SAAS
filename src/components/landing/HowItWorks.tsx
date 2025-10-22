import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';
import { Section } from '../shared/Section';

const steps = [
  {
    step: 1,
    title: "Connect Your Accounts",
    description: "Link Twitter, LinkedIn, Instagram, Facebook in 30 seconds",
    content: (
      <div className="flex justify-center space-x-4">
        <Twitter className="w-8 h-8 text-muted-foreground" />
        <Linkedin className="w-8 h-8 text-muted-foreground" />
        <Facebook className="w-8 h-8 text-muted-foreground" />
        <Instagram className="w-8 h-8 text-muted-foreground" />
      </div>
    ),
  },
  {
    step: 2,
    title: "Train Your AI",
    description: "Upload 5 sample posts. AI learns your unique voice",
    image: PlaceHolderImages.find(p => p.id === 'upload-animation'),
  },
  {
    step: 3,
    title: "Generate & Schedule",
    description: "Create months of content. AI suggests best posting times",
    image: PlaceHolderImages.find(p => p.id === 'calendar-preview'),
  },
  {
    step: 4,
    title: "Analyze & Optimize",
    description: "Track performance. AI recommends improvements",
    image: PlaceHolderImages.find(p => p.id === 'analytics-preview'),
  },
];

export default function HowItWorks() {
  return (
    <Section title="Get started in minutes" subtitle="From Zero to Social Media Hero in 4 Simple Steps">
      <div className="relative">
        <div 
          className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block"
          aria-hidden="true"
        />

        <div className="space-y-16 md:space-y-0">
          {steps.map((step, index) => (
            <div
              key={step.step}
              className="md:grid md:grid-cols-2 md:gap-x-8 items-center"
            >
              <div
                className={`flex flex-col items-center md:items-stretch text-center md:text-left ${
                  index % 2 === 0 ? "md:order-1" : "md:order-2"
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full font-bold text-xl">
                    {step.step}
                  </div>
                  <h3 className="text-2xl font-bold font-headline">{step.title}</h3>
                </div>
                <p className="text-muted-foreground max-w-sm mx-auto md:mx-0">
                  {step.description}
                </p>
              </div>

              <div
                className={`mt-8 md:mt-0 ${
                  index % 2 === 0 ? "md:order-2" : "md:order-1"
                }`}
              >
                <Card className="p-6">
                  {step.image ? (
                    <Image
                      src={step.image.imageUrl}
                      alt={step.image.description}
                      width={600}
                      height={400}
                      className="rounded-lg shadow-md"
                      data-ai-hint={step.image.imageHint}
                    />
                  ) : (
                    <div className="h-64 flex items-center justify-center">
                      {step.content}
                    </div>
                  )}
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
