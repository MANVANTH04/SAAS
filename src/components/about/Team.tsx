import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Linkedin, Twitter } from 'lucide-react';
import { Section } from '../shared/Section';

const teamMembers = [
  {
    name: "Sarah Chen",
    title: "Co-Founder & CEO",
    bio: "Ex-Meta, 10 years in social media AI/ML. Stanford CS.",
    avatarId: "avatar-sc",
    initials: "SC",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Mike Rodriguez",
    title: "Co-Founder & CTO",
    bio: "Ex-Google, led AI infra teams. MIT Computer Science.",
    avatarId: "avatar-mr",
    initials: "MR",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Jennifer Kim",
    title: "Head of Product",
    bio: "Ex-Airbnb PM. Built products for 100M+ users. Berkeley MBA.",
    avatarId: "avatar-jk",
    initials: "JK",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "David Park",
    title: "Head of Engineering",
    bio: "Ex-Stripe, scaled systems to billions of requests. CMU CS.",
    avatarId: "avatar-dp",
    initials: "DP",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Anna Liu",
    title: "Head of Marketing",
    bio: "Ex-HubSpot, grew user base 10x. Northwestern Marketing.",
    avatarId: "avatar-al",
    initials: "AL",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Robert Johnson",
    title: "Head of Customer Success",
    bio: "15 years in SaaS support. Obsessed with customer happiness.",
    avatarId: "avatar-rj",
    initials: "RJ",
    linkedin: "#",
    twitter: "#",
  },
];

export default function Team() {
  return (
    <Section title="Meet the Team" subtitle="The minds behind the magic.">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamMembers.map((member) => {
          const avatarImage = PlaceHolderImages.find(p => p.id === member.avatarId);
          return (
            <Card key={member.name} className="text-center">
              <CardHeader className="items-center">
                <Avatar className="w-24 h-24 mb-4">
                  {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={member.name} data-ai-hint={avatarImage.imageHint} />}
                  <AvatarFallback>{member.initials}</AvatarFallback>
                </Avatar>
                <CardTitle className="font-headline">{member.name}</CardTitle>
                <p className="text-primary font-medium">{member.title}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{member.bio}</p>
              </CardContent>
              <CardFooter className="justify-center gap-4">
                <Button variant="outline" size="icon" asChild>
                  <Link href={member.linkedin}><Linkedin className="w-4 h-4" /></Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <Link href={member.twitter}><Twitter className="w-4 h-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}