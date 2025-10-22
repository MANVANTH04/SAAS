import { Icons } from "@/components/shared/Icons";
import { Section } from "../shared/Section";
import { Twitter, Linkedin, Facebook, Instagram, Rss, Zap } from "lucide-react";

const integrations = [
  { name: "Twitter", icon: Twitter },
  { name: "LinkedIn", icon: Linkedin },
  { name: "Facebook", icon: Facebook },
  { name: "Instagram", icon: Instagram },
  { name: "Discord", icon: Icons.discord },
  { name: "Threads", icon: Icons.threads },
  { name: "Notion", icon: Icons.notion },
  { name: "Slack", icon: Icons.slack },
  { name: "Google", icon: Icons.google },
  { name: "Stripe", icon: Icons.stripe },
  { name: "Shopify", icon: Icons.shopify },
  { name: "Zapier", icon: Zap },
  { name: "RSS", icon: Rss },
  { name: "Adobe", icon: Icons.adobe },
  { name: "Netflix", icon: Icons.netflix },
  { name: "Tesla", icon: Icons.tesla },
];

export default function IntegrationsShowcase() {
  return (
    <Section title="Works With Your Favorite Tools" subtitle="SocialGenius integrates with the tools you already use to streamline your workflow.">
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {integrations.map((integration) => (
          <div key={integration.name} className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors">
            <integration.icon className="h-8 w-8" />
            <span className="font-semibold">{integration.name}</span>
          </div>
        ))}
      </div>
      <p className="text-center mt-8 text-muted-foreground">+ 50 more integrations</p>
    </Section>
  );
}
