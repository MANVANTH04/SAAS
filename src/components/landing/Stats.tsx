'use client';

import { useEffect, useRef, useState } from 'react';
import { Section } from '../shared/Section';
import { cn } from '@/lib/utils';

const stats = [
  { value: '10,000+', label: 'Users' },
  { value: '5.2M+', label: 'Posts' },
  { value: '99.2%', label: 'Uptime' },
  { value: '24/7', label: 'Support' },
];

const AnimatedCounter = ({ targetValue, duration = 2000 }: { targetValue: number, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = targetValue;
      if (start === end) return;

      const incrementTime = (duration / end);
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) {
          clearInterval(timer);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, targetValue, duration]);
  
  // Format number with commas
  return <span ref={ref}>{count.toLocaleString()}</span>;
};


export default function Stats() {
  return (
    <Section>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, index) => {
          const numberPart = stat.value.match(/[\d.]+/);
          const textPart = stat.value.replace(/[\d.]+/, '');
          
          return (
            <div key={index} className="text-center p-4 border rounded-lg shadow-sm">
              <h3 className="text-4xl md:text-5xl font-bold text-primary tracking-tighter">
                {numberPart ? (
                  <>
                    <AnimatedCounter targetValue={parseFloat(numberPart[0].replace(/,/g, '')) * (stat.label === 'Users' ? 1 : 1000)} />
                    {stat.label !== 'Users' && stat.label !== 'Uptime' ? 'M+' : textPart.replace('+', '')}
                    {stat.label === 'Users' && '+'}
                  </>
                ) : (
                  stat.value
                )}
              </h3>
              <p className="mt-2 text-muted-foreground font-medium">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
