import { Button } from "@/components/ui/button";
import { Home, Book } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/shared/Section";

const popularPages = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <Section className="flex flex-col items-center justify-center text-center min-h-[calc(100vh-20rem)]">
      <div className="relative mb-8">
        <h1 className="text-9xl font-bold text-primary opacity-20">404</h1>
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl font-bold text-foreground">
          Oops!
        </p>
      </div>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="max-w-md text-muted-foreground mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex gap-4 mb-8">
        <Button asChild>
          <Link href="/">
            <Home className="mr-2" /> Go Home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/faq">
            <Book className="mr-2" /> Help Center
          </Link>
        </Button>
      </div>
      <div>
        <h3 className="font-semibold mb-2">Popular pages:</h3>
        <ul className="flex gap-4 justify-center">
            {popularPages.map(page => (
                <li key={page.href}>
                    <Link href={page.href} className="text-sm underline hover:text-primary">
                        {page.label}
                    </Link>
                </li>
            ))}
        </ul>
      </div>
    </Section>
  );
}
