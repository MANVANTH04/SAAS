import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, CalendarClock, BarChart3, Repeat, Users, Search } from 'lucide-react';
import Link from 'next/link';
import { Section } from '../shared/Section';

const features = [
  {
    icon: Bot,
    title: "AI Content Generator",
    description: "Generate viral-worthy posts in seconds with Gemini AI",
  },
  {
    icon: CalendarClock,
    title: "Smart Scheduling",
    description: "Auto-post at peak engagement times across all platforms",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Track performance and optimize with real-time insights",
  },
  {
    icon: Repeat,
    title: "Content Repurposing",
    description: "Turn 1 blog post into 50+ social posts automatically",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work together with approval workflows and role permissions",
  },
  {
    icon: Search,
    title: "Competitor Analysis",
    description: "Stay ahead by tracking what's working for competitors",
  },
];

export default function FeaturesGrid() {
  return (
    <div className="relative">
      <div className="absolute inset-0 h-full w-full animated-gradient opacity-20 -z-10" />
      <Section title="Everything you need, nothing you don't">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 glassmorphism"
            >
              <CardHeader>
                <div className="mb-4 bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-6 h-6" />
                </div>
                <CardTitle className="font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
                <Link href="/features" className="mt-4 inline-flex items-center text-sm font-medium text-primary group-hover:underline">
                  Learn more
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
