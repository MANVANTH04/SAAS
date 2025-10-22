
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Section } from '@/components/shared/Section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sparkles, Twitter } from 'lucide-react';

export default function GeneratePage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">
          AI Content Generator ✨
        </h1>
        <p className="text-muted-foreground">
          Create engaging social media posts in seconds
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>1. Select Platform & Content Type</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Button variant="secondary">Twitter</Button>
              <Button variant="ghost">LinkedIn</Button>
              <Button variant="ghost">Facebook</Button>
              <Button variant="ghost">Instagram</Button>
              <Button variant="ghost">Reddit</Button>
              <Button variant="ghost">Discord</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Describe Your Post</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder='e.g., "productivity tips for developers"' />
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">Product Launch</Button>
                <Button variant="outline" size="sm">How-To Guide</Button>
                <Button variant="outline" size="sm">Industry News</Button>
                <Button variant="outline" size="sm">Personal Story</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. Choose Tone & Style</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <Select name="tone" defaultValue="Professional">
                  <SelectTrigger>
                    <SelectValue placeholder="Select tone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Casual">Casual</SelectItem>
                    <SelectItem value="Funny">Funny</SelectItem>
                    <SelectItem value="Inspiring">Inspiring</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">Using: Your Brand Voice (Professional Tech)</p>
            </CardContent>
          </Card>
          
          <Button size="lg" className="w-full">
            <Sparkles className="mr-2"/>
            Generate Content
          </Button>

        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Generated Content</CardTitle>
                </CardHeader>
                <CardContent>
                    <Card className="bg-muted/50 p-4 min-h-[200px] relative">
                        <Twitter className="absolute top-4 right-4 w-5 h-5 text-blue-400"/>
                        <p className="text-sm text-muted-foreground">Your generated content will appear here...</p>
                    </Card>
                    <div className="flex gap-2 mt-4">
                        <Button className="w-full">Schedule</Button>
                        <Button variant="secondary" className="w-full">Save Draft</Button>
                    </div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>History</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>10:15 AM - "5 productivity hacks..."</p>
                    <p>9:42 AM - "New blog post announcement"</p>
                    <p>9:18 AM - "Industry trends 2025"</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
