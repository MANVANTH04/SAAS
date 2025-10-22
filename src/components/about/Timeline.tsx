import { Section } from "../shared/Section";
import { Rocket, Trophy, Users, Briefcase, DollarSign, Target, Milestone } from "lucide-react";

const timelineEvents = [
  {
    date: "2023 Q1",
    title: "Founded & Funded",
    description: "Founded by Sarah Chen and Mike Rodriguez. Raised $500K in seed funding.",
    icon: Rocket,
  },
  {
    date: "2023 Q3",
    title: "Beta Launch",
    description: "Launched our beta with 100 users and became #2 Product of the Day on Product Hunt.",
    icon: Trophy,
  },
  {
    date: "2023 Q4",
    title: "1,000 Customers",
    description: "Reached 1,000 paying customers and launched our AI brand voice training feature.",
    icon: Users,
  },
  {
    date: "2024 Q2",
    title: "Series A & NYC Office",
    description: "Hit the 5,000 users milestone, raised a $3M Series A, and opened our NYC office.",
    icon: Briefcase,
  },
  {
    date: "2024 Q4",
    title: "Named Best AI Tool",
    description: "Launched Team Collaboration, reached 10,000 users, and were named 'Best AI Tool' by TechCrunch.",
    icon: Trophy,
  },
  {
    date: "2025 Q1",
    title: "Gemini Integration",
    description: "Integrated Gemini AI for superior content generation and launched our Enterprise plan, hitting $5M ARR.",
    icon: Rocket,
  },
  {
    date: "2025 Q3",
    title: "You Are Here",
    description: "We're currently planning our native mobile apps and AI video generation features.",
    icon: Target,
    current: true,
  },
  {
    date: "2025 Q4",
    title: "What's Next",
    description: "Coming soon: Advanced analytics and AI-powered audience personas.",
    icon: Milestone,
  },
];

export default function Timeline() {
  return (
    <Section title="Our Journey" subtitle="Mapping our milestones from idea to industry leader.">
      <div className="relative max-w-5xl mx-auto">
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2"
          aria-hidden="true"
        />
        <div className="space-y-16">
          {timelineEvents.map((event, index) => (
            <div
              key={index}
              className="relative flex items-start"
            >
              <div
                className={`flex-shrink-0 w-24 text-right pr-8 ${
                  index % 2 === 0 ? "md:order-1" : "md:order-3"
                }`}
              >
                <p className="font-bold">{event.date}</p>
              </div>
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center z-10 ${
                  index % 2 === 0 ? "md:order-2" : "md:order-2"
                }`}
              >
                <event.icon className="h-6 w-6" />
              </div>
              <div
                className={`flex-grow pl-8 ${
                  index % 2 === 0 ? "md:order-3" : "md:order-1 md:text-right md:pr-8 md:pl-0"
                }`}
              >
                <h3 className={`text-xl font-bold font-headline ${event.current ? "text-primary" : ""}`}>{event.title}</h3>
                <p className="text-muted-foreground">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}