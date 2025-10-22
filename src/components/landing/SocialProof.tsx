import { Icons } from "@/components/shared/Icons";

const logos = [
  { name: 'Tesla', component: Icons.tesla },
  { name: 'Netflix', component: Icons.netflix },
  { name: 'Shopify', component: Icons.shopify },
  { name: 'Adobe', component: Icons.adobe },
  { name: 'Stripe', component: Icons.stripe },
  { name: 'Notion', component: Icons.notion },
  { name: 'Slack', component: Icons.slack },
  { name: 'Google', component: Icons.google },
];

export default function SocialProof() {
  return (
    <div className="py-12 bg-background">
      <div className="container">
        <p className="text-center text-sm font-semibold text-muted-foreground">
          Trusted by 10,000+ brands and creators worldwide
        </p>
        <div className="relative mt-6 overflow-hidden">
          <div className="flex w-max animate-infinite-scroll">
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="flex-shrink-0 w-48 h-12 flex items-center justify-center mx-4">
                <logo.component className="h-8 w-auto text-muted-foreground" />
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
        </div>
      </div>
    </div>
  );
}
