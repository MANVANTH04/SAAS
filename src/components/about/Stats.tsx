'use client';

import { Section } from '../shared/Section';

const statsPrimary = [
  { value: '10,000+', label: 'Active Users' },
  { value: '5.2M+', label: 'Posts Generated' },
  { value: '120', label: 'Countries' },
  { value: '99.97%', label: 'Uptime' },
];

const statsSecondary = [
    { value: '500K', label: 'Hours Saved/Mo' },
    { value: '$5M', label: 'Annual Revenue' },
    { value: '4.9/5', label: 'Rating (2.5K reviews)' },
    { value: '24/7', label: 'Support' },
];

export default function Stats() {
  return (
    <Section title="SocialGenius by the Numbers" className="dark-gradient text-primary-foreground">
        <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {statsPrimary.map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-lg glassmorphism">
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tighter">
                    {stat.value}
                    </h3>
                    <p className="mt-2 text-primary-foreground/80 font-medium">{stat.label}</p>
                </div>
                ))}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {statsSecondary.map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-lg glassmorphism">
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tighter">
                    {stat.value}
                    </h3>
                    <p className="mt-2 text-primary-foreground/80 font-medium">{stat.label}</p>
                </div>
                ))}
            </div>
      </div>
    </Section>
  );
}