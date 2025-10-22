import { Section } from "../shared/Section";
import { Icons } from "../shared/Icons";

const backers = [
  { name: "Y Combinator", icon: Icons.google },
  { name: "Sequoia Capital", icon: Icons.google },
  { name: "Andreessen Horowitz", icon: Icons.google },
  { name: "Google Ventures", icon: Icons.google },
  { name: "First Round Capital", icon: Icons.google },
];


export default function Backers() {
  return (
    <Section title="Backed By The Best">
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {backers.map((backer) => (
          <div key={backer.name} className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
            <backer.icon className="h-8 w-auto" />
            <span className="font-semibold text-lg">{backer.name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}