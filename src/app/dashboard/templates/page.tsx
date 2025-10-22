'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Edit, Trash2, Copy, PlusCircle } from 'lucide-react';
import { Section } from '@/components/shared/Section';

const myTemplates = [
  {
    title: 'Product Launch Announcement',
    category: 'Promotional',
    platform: 'Twitter',
    uses: 23,
    content: `🎉 Excited to announce {product_name}!

{brief_description}

Key features:
• {feature_1}
• {feature_2}
• {feature_3}

Try it now: {link}

{hashtags}`,
  },
  {
    title: 'Monday Motivation',
    category: 'Engagement',
    platform: 'All Platforms',
    uses: 47,
    content: `Happy Monday! 💪

This week's focus: {weekly_theme}

{motivational_quote}

What are you working on this week? 👇

#MondayMotivation #ProductivityTips`,
  },
];

const publicTemplates = [
  {
    title: '"How-To" Thread Template',
    author: 'SocialGenius Team',
    uses: 2847,
    description: 'Perfect for educational Twitter threads',
  },
  {
    title: 'LinkedIn Thought Leadership',
    author: 'Sarah Chen',
    uses: 1923,
    description: 'Establish yourself as an industry expert',
  },
];

export default function TemplatesPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Content Templates</h1>
        <p className="text-muted-foreground">
          Save time with pre-made post templates
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Input placeholder="Search templates..." className="max-w-xs" />
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="promo">Promotional</SelectItem>
              <SelectItem value="edu">Educational</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="twitter">Twitter</SelectItem>
              <SelectItem value="linkedin">LinkedIn</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>My Templates (2)</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            {myTemplates.map((template) => (
              <Card key={template.title}>
                <CardHeader>
                  <CardTitle>{template.title}</CardTitle>
                  <CardDescription>
                    {template.category} • {template.platform} • {template.uses}{' '}
                    uses
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <pre className="text-xs bg-muted p-3 rounded-md whitespace-pre-wrap font-mono">
                    {template.content}
                  </pre>
                </CardContent>
                <CardContent className="border-t p-4 flex justify-end gap-2">
                  <Button size="sm">Use Template</Button>
                  <Button variant="outline" size="sm">
                    <Edit className="mr-2" />
                    Edit
                  </Button>
                  <Button variant="destructive" size="sm">
                    <Trash2 className="mr-2" />
                    Delete
                  </Button>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Create New Template</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="Template Name" />
            <div className="grid md:grid-cols-2 gap-4">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="promo">Promotional</SelectItem>
                  <SelectItem value="edu">Educational</SelectItem>
                  <SelectItem value="engage">Engagement</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="twitter">Twitter</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Textarea
              placeholder="Template Content... Use {variables} for dynamic content."
              rows={6}
            />
            <div className="flex gap-2">
              <Button>
                <PlusCircle className="mr-2" /> Save Template
              </Button>
              <Button variant="secondary">Save & Use Now</Button>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Public Template Library (200+)</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            {publicTemplates.map((template) => (
              <Card key={template.title}>
                <CardHeader>
                  <CardTitle>⭐ {template.title}</CardTitle>
                  <CardDescription>
                    By {template.author} • {template.uses} uses
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {template.description}
                  </p>
                </CardContent>
                <CardContent className="border-t p-4 flex justify-end gap-2">
                  <Button size="sm">Use Template</Button>
                  <Button variant="outline" size="sm">
                    <Copy className="mr-2" />
                    Save to My Library
                  </Button>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
