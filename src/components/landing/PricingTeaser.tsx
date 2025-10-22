import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { Section } from '../shared/Section';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    cta: 'Start Free',
    isPopular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    cta: 'Most Popular',
    isPopular: true,
  },
  {
    name: 'Business',
    price: '$99',
    period: '/month',
    cta: 'Best Value',
    isPopular: false,
  },
];

export default function PricingTeaser() {
  return (
    <Section title="Simple, Transparent Pricing" subtitle="Choose the plan that's right for you.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`flex flex-col ${plan.isPopular ? 'border-primary ring-2 ring-primary' : ''}`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 right-0 -mt-3 -mr-3 px-3 py-1 text-sm font-bold text-white bg-gradient-to-r from-primary to-accent rounded-full">
                Most Popular
              </div>
            )}
            <CardHeader className="items-center">
              <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
              <div className="flex items-baseline">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 text-center">
              <p className="font-medium text-primary">{plan.cta}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.isPopular ? 'default' : 'outline'}>
                Get Started
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link href="/pricing" className="text-primary font-medium hover:underline">
          View Full Pricing →
        </Link>
      </div>
    </Section>
  );
}
