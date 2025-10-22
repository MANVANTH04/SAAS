'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import { Section } from '../shared/Section';

const testimonials = [
  {
    name: "Sarah Chen",
    title: "Marketing Director @ TechStart",
    avatarId: "avatar-sc",
    initials: "SC",
    quote: "SocialGenius saved me 15 hours a week. The AI actually understands my brand voice!",
  },
  {
    name: "Mike Rodriguez",
    title: "Founder @ GrowthLabs",
    avatarId: "avatar-mr",
    initials: "MR",
    quote: "We 5x'd our engagement in 2 months. The analytics are insanely good.",
  },
  {
    name: "Jennifer Kim",
    title: "Content Creator (120K followers)",
    avatarId: "avatar-jk",
    initials: "JK",
    quote: "Best $29/month I spend. Feels like having a full-time social media manager.",
  },
];

export default function Testimonials() {
  return (
    <Section>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full max-w-4xl mx-auto"
      >
        <CarouselContent>
          {testimonials.map((testimonial, index) => {
            const avatarImage = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
            return (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center h-full">
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <p className="mb-4 text-lg font-medium">&quot;{testimonial.quote}&quot;</p>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint} />}
                          <AvatarFallback>{testimonial.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            )
          })}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </Section>
  );
}
