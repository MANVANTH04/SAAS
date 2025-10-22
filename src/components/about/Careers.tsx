import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Section } from "../shared/Section";

const openRoles = [
  "Senior Full-Stack Engineer",
  "ML Engineer (AI/NLP)",
  "Product Designer",
  "Growth Marketing Manager",
  "Customer Success Manager",
];

const perks = [
  "Competitive salary + equity",
  "Remote-first culture",
  "Unlimited PTO",
  "Health, dental, vision",
  "Latest tech equipment",
  "Annual learning budget",
];

export default function Careers() {
  return (
    <Section>
        <Card className="max-w-4xl mx-auto dark-gradient text-primary-foreground">
            <CardHeader className="text-center">
                <CardTitle className="text-4xl font-headline">🚀 Join Our Team</CardTitle>
                <CardDescription className="text-primary-foreground/80">We&apos;re hiring across engineering, product, design, and growth.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8">
                <div>
                    <h3 className="font-semibold text-lg mb-4">Open Roles</h3>
                    <ul className="space-y-2">
                        {openRoles.map(role => (
                            <li key={role} className="p-3 bg-white/10 rounded-md">{role}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-lg mb-4">Perks & Benefits</h3>
                    <ul className="space-y-2">
                        {perks.map(perk => (
                            <li key={perk} className="flex items-center gap-2">
                                <Check className="w-5 h-5 text-green-400" />
                                <span>{perk}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
            <CardContent className="text-center">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-200">View Open Positions</Button>
            </CardContent>
        </Card>
    </Section>
  );
}