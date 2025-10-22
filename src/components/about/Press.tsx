import { Section } from "../shared/Section";
import { Icons } from "../shared/Icons";

const press = [
  { name: "TechCrunch", icon: Icons.google },
  { name: "Forbes", icon: Icons.google },
  { name: "Product Hunt", icon: Icons.google },
  { name: "The Verge", icon: Icons.google },
  { name: "VentureBeat", icon: Icons.google },
  { name: "Mashable", icon: Icons.google },
  { name: "Fast Company", icon: Icons.google },
];


export default function Press() {
  return (
    <Section title="As Featured In">
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {press.map((item) => (
          <div key={item.name} className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
            <item.icon className="h-8 w-auto" />
            <span className="font-semibold text-lg">{item.name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}