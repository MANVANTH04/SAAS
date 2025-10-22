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
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import {
  Check,
  Edit,
  Trash2,
  Settings,
  PlusCircle,
  Upload,
  Bot,
  Star,
  RefreshCcw,
} from 'lucide-react';
import { Section } from '@/components/shared/Section';

const brandVoices = [
  {
    name: 'Primary Voice: "Professional Tech"',
    trained: 'Oct 1, 2025',
    samples: 15,
    accuracy: 94,
    tone: 'Professional yet approachable',
    style: 'Educational with personal anecdotes',
    vocabulary: 'Tech-focused, clear, concise',
    emojiUse: 'Strategic, not overwhelming',
    active: true,
  },
  {
    name: 'Personal Brand: "Casual & Friendly"',
    trained: 'Sep 20, 2025',
    samples: 8,
    accuracy: 87,
    tone: 'Casual, conversational',
    style: 'Personal stories, relatable',
    vocabulary: 'Simple, direct',
    emojiUse: 'Frequent and fun',
    active: false,
  },
];

export default function BrandVoicePage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">
          Brand Voice Training
        </h1>
        <p className="text-muted-foreground">
          Teach AI to write in your unique style
        </p>
      </header>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Your Brand Voices (2/3)</CardTitle>
            <Button size="sm" className="absolute top-6 right-6">
              <PlusCircle className="mr-2" /> Create New
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {brandVoices.map((voice) => (
              <Card
                key={voice.name}
                className={voice.active ? 'border-primary' : ''}
              >
                <CardHeader>
                  <CardTitle
                    className={voice.active ? 'text-primary' : ''}
                  >{`${voice.active ? '✅' : ''} ${voice.name}`}</CardTitle>
                  <CardDescription>
                    Trained: {voice.trained} • {voice.samples} sample posts •
                    Accuracy: {voice.accuracy}%
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p>
                      <span className="font-semibold">Tone:</span> {voice.tone}
                    </p>
                    <p>
                      <span className="font-semibold">Style:</span> {voice.style}
                    </p>
                  </div>
                  <div>
                    <p>
                      <span className="font-semibold">Vocabulary:</span>{' '}
                      {voice.vocabulary}
                    </p>
                    <p>
                      <span className="font-semibold">Emoji Use:</span>{' '}
                      {voice.emojiUse}
                    </p>
                  </div>
                </CardContent>
                <CardContent className="border-t p-4 flex justify-end gap-2">
                  <Button variant="outline" size="sm">
                    <Edit className="mr-2" /> Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    <RefreshCcw className="mr-2" /> Retrain
                  </Button>
                  <Button
                    variant={voice.active ? 'secondary' : 'default'}
                    size="sm"
                  >
                    <Check className="mr-2" /> Set as Default
                  </Button>
                  <Button variant="destructive" size="sm">
                    <Trash2 className="mr-2" /> Delete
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
            <CardTitle>Train New Brand Voice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Step 1: Name Your Voice</h3>
              <Input placeholder="e.g., 'My Weekly Newsletter Voice'" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">
                Step 2: Upload Sample Posts (5-20 recommended)
              </h3>
              <Card className="p-4 border-dashed">
                <Textarea
                  placeholder="Paste your sample posts here, one per line..."
                  rows={8}
                />
                <div className="mt-4 flex gap-4">
                  <Button>
                    <Upload className="mr-2" /> Upload from File
                  </Button>
                  <Button variant="outline">
                    <Settings className="mr-2" /> Import from Connected Account
                  </Button>
                </div>
              </Card>
            </div>
            <div>
              <h3 className="font-semibold mb-2">
                Step 3: Define Characteristics
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tech">Technology</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Target Audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="devs">Developers</SelectItem>
                    <SelectItem value="marketers">Marketers</SelectItem>
                    <SelectItem value="founders">Founders</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button size="lg" className="w-full">
              <Bot className="mr-2" /> Train AI Now (~2 minutes)
            </Button>
          </CardContent>
        </Card>
      </Section>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Test Your Brand Voice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="Enter a topic, e.g., 'productivity tips for developers'" />
            <Button>Generate Test Post</Button>
            <Card className="bg-muted p-4">
              <p className="text-sm text-muted-foreground">
                Generated post will appear here...
              </p>
            </Card>
            <div className="flex items-center gap-2">
              <p>Rate this output:</p>
              <div className="flex text-yellow-400">
                <Star />
                <Star />
                <Star />
                <Star />
                <Star />
              </div>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Fine-Tune Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label>Creativity Level</label>
              <Slider defaultValue={[50]} max={100} step={1} />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Conservative</span>
                <span>Balanced</span>
                <span>Creative</span>
              </div>
            </div>
            <div>
              <label>Formality</label>
              <Slider defaultValue={[60]} max={100} step={1} />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Casual</span>
                <span>Professional-Casual</span>
                <span>Formal</span>
              </div>
            </div>
            <div>
              <label>Forbidden Words/Phrases</label>
              <Input placeholder="Add words to avoid, separated by commas" />
            </div>
            <div>
              <label>Preferred Phrases</label>
              <Input placeholder="Add phrases to use more often" />
            </div>
            <Button>Save Settings</Button>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
