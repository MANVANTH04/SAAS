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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { PlusCircle, Search, Twitter, Linkedin, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Section } from '@/components/shared/Section';

const competitors = [
  {
    name: '@competitorA',
    company: 'TechStartup Inc',
    trackedSince: 'Oct 1, 2025',
    followers: '45,230',
    followerChange: '+2.3%',
    avgEngagement: '387/post',
    engagementChange: '+15%',
    frequency: '4.2/day',
    topContent: 'Threads (8.5% engagement)',
    bestTime: '10 AM EST',
    topHashtag: '#TechTips',
    icon: Twitter,
    iconClass: 'text-blue-500',
  },
  {
    name: 'CompetitorB',
    company: 'MarketingPro Agency',
    trackedSince: 'Sep 20, 2025',
    followers: '28,450',
    followerChange: '+1.8%',
    avgEngagement: '234/post',
    engagementChange: '+8%',
    frequency: '2.1/day',
    topContent: 'Videos (7.1% engagement)',
    bestTime: '3 PM EST',
    topHashtag: '#Marketing',
    icon: Linkedin,
    iconClass: 'text-blue-700',
  },
];

const comparisonData = [
  { name: 'Wk 1', You: 7.1, CompA: 6.5, CompB: 5.2, CompC: 4.8 },
  { name: 'Wk 2', You: 7.3, CompA: 6.8, CompB: 5.5, CompC: 5.0 },
  { name: 'Wk 3', You: 7.0, CompA: 6.9, CompB: 5.3, CompC: 4.9 },
  { name: 'Wk 4', You: 7.2, CompA: 6.8, CompB: 5.4, CompC: 4.9 },
];

const benchmarks = [
  { metric: 'Followers', you: '12.5K', comp1: '45.2K', comp2: '28.4K', comp3: '15.8K', industry: '22.3K' },
  { metric: 'Engagement', you: '7.2%', comp1: '6.8%', comp2: '5.4%', comp3: '4.9%', industry: '5.8%' },
  { metric: 'Posts/Day', you: '3.2', comp1: '4.2', comp2: '2.1', comp3: '5.8', industry: '3.5' },
  { metric: 'Avg Reach', you: '8.5K', comp1: '15.2K', comp2: '9.8K', comp3: '6.2K', industry: '10.1K' },
];

const trendingContent = [
    {
        handle: "@competitorA",
        time: "2 days ago",
        engagements: "2.4K",
        text: "\"10 AI tools that will replace your job (unless you use them first)...\"",
        format: "Thread (12 tweets)",
        engagementRate: "8.9% (Very High)",
        hashtags: "#AI #FutureOfWork #TechTools",
        insight: "Contrarian titles drive engagement"
    },
    {
        handle: "CompetitorB",
        time: "3 days ago",
        engagements: "1.8K",
        text: "\"This is how we generated 1000 leads with a single LinkedIn post...\"",
        format: "Video",
        engagementRate: "7.1% (High)",
        hashtags: "#LeadGen #MarketingStrategy",
        insight: "Behind-the-scenes content performs well"
    }
]

export default function CompetitorsPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Competitor Analysis</h1>
        <p className="text-muted-foreground">
          Track what&apos;s working for your competitors
        </p>
      </header>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Tracked Competitors (5/20)</CardTitle>
            <Button size="sm" className="absolute top-6 right-6">
              <PlusCircle className="mr-2" /> Add Competitor
            </Button>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            {competitors.map((comp) => (
              <Card key={comp.name}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <comp.icon className={comp.iconClass} /> {comp.name}
                  </CardTitle>
                  <CardDescription>
                    {comp.company} • Tracked since {comp.trackedSince}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                    <p><strong>Followers:</strong> {comp.followers} <span className="text-green-500">{comp.followerChange}</span></p>
                    <p><strong>Avg Engagement:</strong> {comp.avgEngagement} <span className="text-green-500">{comp.engagementChange}</span></p>
                    <p><strong>Post Frequency:</strong> {comp.frequency}</p>
                    <p><strong>Top Content:</strong> {comp.topContent}</p>
                    <p><strong>Best Time:</strong> {comp.bestTime}</p>
                    <p><strong>Top Hashtag:</strong> {comp.topHashtag}</p>
                </CardContent>
                <CardContent className="border-t p-4 flex justify-end gap-2">
                  <Button variant="outline" size="sm">View Details</Button>
                  <Button variant="ghost" size="sm">View Posts</Button>
                  <Button variant="destructive" size="sm">Stop Tracking</Button>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      </Section>

      <div className="grid md:grid-cols-2 gap-8">
        <Section>
            <Card>
                <CardHeader>
                    <CardTitle>Performance Comparison</CardTitle>
                    <CardDescription>Engagement Rate, Last 30 Days</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={comparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="You" stroke="#8884d8" strokeWidth={2} />
                        <Line type="monotone" dataKey="CompA" stroke="#82ca9d" />
                        <Line type="monotone" dataKey="CompB" stroke="#ffc658" />
                        <Line type="monotone" dataKey="CompC" stroke="#ff8042" />
                    </LineChart>
                    </ResponsiveContainer>
                    <p className="text-center text-sm mt-4 font-semibold text-primary">🎉 You&apos;re outperforming 3 out of 5 competitors!</p>
                </CardContent>
            </Card>
        </Section>
        <Section>
            <Card>
                <CardHeader>
                    <CardTitle>Competitor Benchmarks</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Metric</TableHead>
                            <TableHead>You</TableHead>
                            <TableHead>Comp1</TableHead>
                            <TableHead>Industry</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {benchmarks.map((row) => (
                                <TableRow key={row.metric}>
                                <TableCell className="font-medium">{row.metric}</TableCell>
                                <TableCell>{row.you}</TableCell>
                                <TableCell>{row.comp1}</TableCell>
                                <TableCell>{row.industry}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                     <div className="mt-4 space-y-2 text-sm">
                        <p className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Your engagement is above industry average!</p>
                        <p className="flex items-center gap-2"><AlertCircle className="w-4 h-4 text-yellow-500" /> You&apos;re posting less than competitors.</p>
                    </div>
                </CardContent>
            </Card>
        </Section>
      </div>

      <Section>
        <Card>
            <CardHeader>
                <CardTitle>Trending Content From Competitors</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
                {trendingContent.map(post => (
                    <Card key={post.handle}>
                        <CardHeader>
                            <CardTitle className="text-base">🔥 {post.handle} • {post.time}</CardTitle>
                            <CardDescription>{post.engagements} engagements</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p className="font-medium">{post.text}</p>
                            <p><strong>Format:</strong> {post.format}</p>
                            <p><strong>Engagement:</strong> {post.engagementRate}</p>
                            <p><strong>Hashtags:</strong> {post.hashtags}</p>
                            <p className="text-primary pt-2"><strong>💡 Insight:</strong> {post.insight}</p>
                        </CardContent>
                        <CardContent className="border-t pt-4 flex gap-2">
                             <Button size="sm">View Full Post</Button>
                             <Button variant="outline" size="sm">Save for Inspiration</Button>
                        </CardContent>
                    </Card>
                ))}
            </CardContent>
        </Card>
      </Section>
    </div>
  );
}
