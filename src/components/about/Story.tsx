import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "../shared/Section";

export default function Story() {
  return (
    <Section title="Our Story">
      <Card className="max-w-3xl mx-auto glassmorphism">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-center">From Frustration to Innovation</CardTitle>
        </CardHeader>
        <CardContent className="text-lg text-muted-foreground space-y-4">
          <p>
            Founded in 2023 by a team of ex-Meta and Google engineers, SocialGenius was born out of a shared frustration: social media management had become a soul-crushing time sink.
          </p>
          <p className="font-medium text-foreground text-xl text-center italic py-4">
            &quot;What if AI could handle the busywork while humans focus on strategy and creativity?&quot;
          </p>
          <p>
            That simple question sparked an 18-month journey. Today, SocialGenius helps over 10,000 users save more than 500,000 hours every single month. We've built the tool we always wished we had.
          </p>
          <p className="font-bold text-center text-primary pt-4">
            And this is just the beginning.
          </p>
        </CardContent>
      </Card>
    </Section>
  );
}