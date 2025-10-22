'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Twitter,
  Linkedin,
  Facebook,
  MessageCircle,
  ThumbsUp,
  Share2,
  Trash2,
  Bot,
  AlertTriangle,
  Bookmark,
} from 'lucide-react';
import { Section } from '@/components/shared/Section';

const inboxItems = [
  {
    platform: 'twitter',
    user: '@sarahchen',
    time: '5 min ago',
    text: 'This is gold! 🔥 Especially tip #3...',
    post: 'On: "5 productivity hacks for developers"',
    sentiment: 'Positive',
    sentimentEmoji: '😊',
  },
  {
    platform: 'linkedin',
    user: 'Mike Rodriguez',
    time: '12 min ago',
    text: 'Curious about tip #4. Can you elaborate?',
    post: 'On: "5 productivity hacks..." (LinkedIn)',
    sentiment: 'Neutral (Question)',
    sentimentEmoji: '🤔',
    aiSuggestion:
      'Great question! Tip #4 is about batching similar tasks. For example, I schedule all meetings on Tuesdays and Thursdays...',
  },
  {
    platform: 'facebook',
    user: 'Anna Lee',
    time: '23 min ago',
    text: "This doesn't work. Tried it and failed.",
    post: 'On: "Behind the scenes..." (Facebook)',
    sentiment: 'Negative',
    sentimentEmoji: '😞',
    priority: true,
    aiSuggestion:
      "I'm sorry to hear it didn't work for you! Can you share more details about what happened? I'd love to help troubleshoot.",
  },
  {
    platform: 'twitter',
    user: '@techstartup',
    time: '1 hour ago',
    text: 'Hey! Loved your post. Would you be open to collaborating on a project?',
    post: 'Direct Message',
    sentiment: 'Positive (Opportunity)',
    sentimentEmoji: '🤝',
  },
];

const platformIcons = {
  twitter: <Twitter className="w-5 h-5 text-blue-500" />,
  linkedin: <Linkedin className="w-5 h-5 text-blue-700" />,
  facebook: <Facebook className="w-5 h-5 text-blue-600" />,
};

export default function EngagementHubPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Engagement Hub</h1>
        <p className="text-muted-foreground">
          Monitor and respond to all interactions
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Inbox Filters</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4 items-center">
          <div className="flex gap-2">
            <Button variant="secondary">All</Button>
            <Button variant="ghost">Mentions</Button>
            <Button variant="ghost">Comments</Button>
            <Button variant="ghost">DMs</Button>
            <Button variant="ghost">Replies</Button>
          </div>
          <div className="flex gap-2 ml-auto">
            <Select defaultValue="all">
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="unread">
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="read">Read</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Sentiment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="positive">Positive</SelectItem>
                <SelectItem value="neutral">Neutral</SelectItem>
                <SelectItem value="negative">Negative</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Input placeholder="Search conversations..." className="w-full mt-4 md:w-auto md:mt-0" />
        </CardContent>
      </Card>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Inbox (47 unread)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {inboxItems.map((item, index) => (
              <Card key={index} className="p-4">
                <div className="flex gap-4">
                  <div>{platformIcons[item.platform as keyof typeof platformIcons]}</div>
                  <div className="w-full">
                    <div className="flex justify-between">
                      <div>
                        <span className="font-bold">{item.user}</span>
                        <span className="text-muted-foreground">
                          {' '}
                          • {item.time}
                        </span>
                      </div>
                      {item.priority && (
                        <Badge variant="destructive">
                          <AlertTriangle className="mr-1" /> Priority
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm">{item.post}</p>
                    <p className="my-2">{item.text}</p>
                    <p className="text-sm text-muted-foreground">
                      Sentiment: {item.sentimentEmoji} {item.sentiment}
                    </p>
                    {item.aiSuggestion && (
                      <Card className="mt-2 bg-background p-3">
                        <p className="text-sm font-semibold flex items-center gap-2">
                          <Bot className="w-4 h-4 text-primary" /> AI Suggested
                          Reply
                        </p>
                        <p className="text-sm mt-1">{item.aiSuggestion}</p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm">Use This</Button>
                          <Button size="sm" variant="ghost">
                            Regenerate
                          </Button>
                        </div>
                      </Card>
                    )}
                    <div className="flex gap-2 mt-4">
                      <Button size="sm">
                        <MessageCircle className="mr-2" /> Reply
                      </Button>
                      <Button size="sm" variant="ghost">
                        <ThumbsUp />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Share2 />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Bookmark />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-red-500">
                        <Trash2 />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            <Button variant="outline" className="w-full">
              Load More...
            </Button>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
