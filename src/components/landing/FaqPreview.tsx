import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Section } from '../shared/Section';

const faqItems = [
  {
    question: "How does the AI learn my brand voice?",
    answer: "You upload 5-10 sample posts (e.g., from Twitter or LinkedIn). Our AI analyzes the tone, style, vocabulary, and sentence structure to create a unique voice profile for your brand. This ensures all generated content matches your style.",
  },
  {
    question: "Can I use it for multiple clients?",
    answer: "Yes! Our Pro plan supports up to 3 brand voice profiles, and our Business plan scales to 10 or more, making it perfect for agencies and freelancers managing multiple clients with distinct brand identities.",
  },
  {
    question: "What platforms do you support?",
    answer: "We support all major platforms including Twitter/X, LinkedIn, Facebook, Instagram (Posts, Stories, Reels), TikTok, Reddit, and Discord. We are constantly adding more based on user feedback.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes, we offer a 14-day free trial on our Pro plan with no credit card required. You get access to all Pro features to see how SocialGenius can transform your workflow.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "Absolutely. You can cancel your subscription at any time from your account dashboard with a single click. No questions asked. Your plan will remain active until the end of the current billing cycle.",
  },
];

export default function FaqPreview() {
  return (
    <Section title="Frequently Asked Questions">
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-8 text-center">
          <Link href="/faq" className="text-primary font-medium hover:underline">
            View All FAQs →
          </Link>
        </div>
      </div>
    </Section>
  );
}
