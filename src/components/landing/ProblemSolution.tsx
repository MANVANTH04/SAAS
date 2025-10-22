import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';
import { Section } from '../shared/Section';

const problemPoints = [
  "Spending 4 hours/day on social media",
  "Inconsistent posting schedule",
  "Writer's block every day",
  "Can't track what works",
];

const solutionPoints = [
  "AI generates months of content in minutes",
  "Auto-schedule across all platforms",
  "Never run out of ideas",
  "Smart analytics tell you what works",
];

const afterPoints = [
  "Save 20 hours/week",
  "3x engagement rate",
  "Consistent brand voice",
  "Data-driven decisions",
];

export default function ProblemSolution() {
  return (
    <Section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <X className="w-8 h-8 p-1.5 bg-red-100 text-red-600 rounded-full" />
              <span className='font-headline'>Before SocialGenius</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {problemPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-primary/50 ring-2 ring-primary/20 shadow-lg scale-105">
           <div className="absolute top-0 right-0 -mt-3 -mr-3 px-3 py-1 text-sm font-bold text-white bg-gradient-to-r from-primary to-accent rounded-full">
            WITH SOCIALGENIUS
          </div>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
             <span className="w-8 h-8 p-1.5 bg-primary/10 text-primary rounded-full animate-pulse">⚡</span>
              <span className='font-headline'>The Transformation</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {solutionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="w-5 h-5 text-primary mt-1 flex-shrink-0">⚡</span>
                  <span className="font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Check className="w-8 h-8 p-1.5 bg-green-100 text-green-600 rounded-full" />
              <span className='font-headline'>After SocialGenius</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {afterPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
