import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "../shared/Section";
import { Target, Eye, Gem } from "lucide-react";

const items = [
  {
    icon: Target,
    title: "Our Mission",
    description: "Empower every creator and business to build authentic connections at scale with AI-powered tools.",
    className: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "A world where quality content and genuine engagement are accessible to all, not just those with big budgets or large teams.",
    className: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900",
  },
  {
    icon: Gem,
    title: "Our Values",
    description: (
      <ul className="space-y-2 list-none p-0">
        <li><span className="font-semibold">1. Human-First AI:</span> Technology that amplifies human creativity, not replaces it.</li>
        <li><span className="font-semibold">2. Radical Transparency:</span> No hidden fees, no dark patterns. What you see is what you get.</li>
        <li><span className="font-semibold">3. Customer Obsession:</span> Every feature starts with, &quot;How does this help our users?&quot;</li>
        <li><span className="font-semibold">4. Move Fast, Build Trust:</span> Ship quickly but never compromise on security or quality.</li>
      </ul>
    ),
    className: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900 md:col-span-2",
  },
];


export default function MissionVision() {
  return (
    <Section title="Our Guiding Principles">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((item, index) => (
          <Card key={index} className={item.className}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <item.icon className="w-8 h-8 p-1.5 bg-background rounded-full" />
                <span className="font-headline">{item.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {typeof item.description === 'string' ? (
                <p className="text-muted-foreground">{item.description}</p>
              ) : (
                <div className="text-muted-foreground">{item.description}</div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}