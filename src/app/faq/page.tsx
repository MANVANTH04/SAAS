
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/shared/Section";
import { MessageSquare, BookOpen } from "lucide-react";

const faqCategories = [
  {
    title: "Account Management",
    items: [
      {
        question: "How do I upgrade my plan?",
        answer:
          "Go to Dashboard → Billing → Upgrade. Changes take effect immediately and you're only charged the prorated difference for the current billing period.",
      },
      {
        question: "How do I downgrade my plan?",
        answer:
          "Go to Dashboard → Billing → Change Plan. Downgrade takes effect at the end of your current billing period. You keep all features until then.",
      },
      {
        question: "What happens to my data if I downgrade to Free?",
        answer:
          "Your data is never deleted! If you downgrade: All historical posts remain accessible, analytics data is preserved, you can still view past scheduled posts, and you're limited to Free plan features going forward. You can upgrade again anytime to restore full access.",
      },
      {
        question: "Can I have multiple accounts/workspaces?",
        answer:
          "Yes! Create separate workspaces for different brands or clients. Each workspace has its own: Connected social accounts, brand voice profile, content calendar, team members, and analytics. Perfect for agencies managing multiple clients.",
      },
      {
        question: "How do I invite team members?",
        answer:
          "Dashboard → Team → Invite Members → Enter email and select role (Admin/Editor/Viewer) → Send invite. They'll receive an email to join your workspace.",
      },
      {
        question: "Can I transfer ownership of my account?",
        answer:
          "Yes! Contact support and we'll help you transfer ownership to another team member. All data and settings remain intact.",
      },
      {
        question: "I forgot my password. How do I reset it?",
        answer:
          "Click \"Forgot Password\" on the login page → Enter your email → Check your inbox for reset link → Create new password. If you don't receive the email, check spam or contact support.",
      },
    ],
  },
  {
    title: "Technical Questions",
    items: [
      {
        question: "What are the system requirements?",
        answer:
          "SocialGenius is web-based and works on: Chrome, Firefox, Safari, Edge (latest versions), Windows, Mac, Linux, and is mobile responsive for iOS and Android. No downloads or installations required!",
      },
      {
        question: "Is there a mobile app?",
        answer:
          "Currently, SocialGenius is a mobile-responsive web app. Native iOS and Android apps are coming in Q1 2026. You can add our web app to your home screen for an app-like experience.",
      },
      {
        question: "Do you have an API?",
        answer:
          "Yes! Business and Enterprise plans include API access. Documentation at docs.socialgenius.ai/api. Features include: programmatic content generation, scheduling posts via API, fetching analytics data, managing team members, and webhooks for real-time events.",
      },
      {
        question: "What's your uptime guarantee?",
        answer:
          "We guarantee 99.9% uptime. Check real-time status at status.socialgenius.ai. Historical uptime: 99.97%.",
      },
      {
        question: "Do you have a Slack/Discord bot?",
        answer:
          "Yes! Install our bot to get notifications of post performance, approve posts from Slack/Discord, generate content with slash commands, and receive engagement alerts. Available on Pro plan and above.",
      },
    ],
  },
  {
    title: "Support & Troubleshooting",
    items: [
      {
        question: "How can I contact support?",
        answer:
          "Multiple ways: Live chat (bottom right corner) - response in 2 min, Email: support@socialgenius.ai - response in 2 hours, Help Center: help.socialgenius.ai, Video tutorials: youtube.com/socialgenius. Pro/Business plans get priority support.",
      },
      {
        question: "What are your support hours?",
        answer:
          "Free plan: Email support, 24-48 hour response. Pro plan: Priority email + chat, 2-4 hour response. Business plan: Priority support, 1 hour response. Enterprise: 24/7 phone support + dedicated manager.",
      },
      {
        question: "My post didn't publish. What happened?",
        answer:
          "Common issues: Account disconnected - reconnect in Settings, post violated platform rules, rate limits reached (too many posts in short time), or the platform was down temporarily. Check Dashboard → Activity Log for details. Contact support if the issue persists.",
      },
      {
        question: "Why isn't the AI generating good content?",
        answer:
          "Tips to improve: Upload more sample posts (10+ works best), be specific in prompts, adjust tone settings, try regenerating 2-3 times, and edit the output to train the AI further. The AI improves over time as you use it more!",
      },
      {
        question: "Can I get training/onboarding help?",
        answer:
          "Yes! We offer: Free video tutorials (30+ videos), written guides and documentation, live onboarding calls (Business/Enterprise), and 1-on-1 training sessions (Enterprise only). Book a free demo call: socialgenius.ai/demo.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <Section title="Frequently Asked Questions" subtitle="Find answers to common questions about SocialGenius AI.">
      <div className="max-w-4xl mx-auto">
        {faqCategories.map((category) => (
          <div key={category.title} className="mb-12">
            <h2 className="text-2xl font-bold mb-4 font-headline border-b pb-2">{category.title}</h2>
            <Accordion type="single" collapsible className="w-full">
              {category.items.map((item, index) => (
                <AccordionItem key={index} value={`item-${category.title}-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}

        <Card className="mt-16 text-center">
            <CardHeader>
                <CardTitle>Still Have Questions?</CardTitle>
                <CardDescription>Can't find the answer you're looking for? We're here to help.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Start Live Chat
                </Button>
                <Button variant="outline">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Browse Help Center
                </Button>
            </CardContent>
        </Card>
      </div>
    </Section>
  );
}
