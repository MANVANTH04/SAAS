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
import { Badge } from '@/components/ui/badge';
import { Flame, Search, TrendingUp, AlertTriangle, PlusCircle } from 'lucide-react';
import { Section } from '@/components/shared/Section';

const trendingHashtags = [
    {
        tag: '#AI',
        volume: '47.2K posts today',
        trend: '+125%',
        engagement: '8.2% average',
        competition: 'High',
        relevance: 5,
        related: ['#ArtificialIntelligence', '#MachineLearning', '#AITools']
    },
    {
        tag: '#ProductivityTips',
        volume: '12.8K posts today',
        trend: '+45%',
        engagement: '6.9% average',
        competition: 'Medium',
        relevance: 5,
        related: ['#WorkSmart', '#TimeManagement', '#ProductivityHacks'],
        insight: 'This is your sweet spot! Use it more often.'
    }
]

const suggestedCombinations = [
    {
        title: "Optimal Mix (High reach + relevance)",
        tags: "#ProductivityTips #Coding #DevLife",
        reach: "15K-25K",
        engagement: "6.8%",
    },
    {
        title: "Niche-Focused (Targeted audience)",
        tags: "#100DaysOfCode #DevCommunity #CodeNewbie",
        reach: "5K-10K",
        engagement: "8.2%",
    },
    {
        title: "Broad Reach (Maximum exposure)",
        tags: "#Tech #Technology #Innovation #FutureOfWork",
        reach: "50K-100K",
        engagement: "3.2%",
    },
]

const yourHashtags = {
    top: [
        { tag: '#ProductivityTips', uses: 18, engagement: '7.2%' },
        { tag: '#DevLife', uses: 15, engagement: '6.8%' },
        { tag: '#Coding', uses: 12, engagement: '6.5%' },
    ],
    underperforming: [
        { tag: '#SocialMedia', uses: 5, engagement: '2.1%' },
        { tag: '#Business', uses: 4, engagement: '1.8%' },
    ]
}

export default function HashtagsPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Hashtag Research</h1>
        <p className="text-muted-foreground">
          Find trending and relevant hashtags for your content
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Hashtag Finder</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input placeholder="Search hashtags or topics..." className="pl-10" />
            </div>
            <Button>Find Hashtags</Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" size="sm">Trending Now</Button>
            <Button variant="ghost" size="sm">Tech</Button>
            <Button variant="ghost" size="sm">Marketing</Button>
            <Button variant="ghost" size="sm">Business</Button>
            <Button variant="ghost" size="sm">Productivity</Button>
            <Button variant="ghost" size="sm">AI</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        <Section>
            <Card>
                <CardHeader>
                    <CardTitle>Trending Hashtags (Today)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {trendingHashtags.map(item => (
                        <Card key={item.tag} className="p-4">
                            <CardTitle className="flex items-center gap-2 text-lg"><Flame className="text-orange-500" /> {item.tag}</CardTitle>
                            <CardDescription>Volume: {item.volume} • Trend: <span className="text-green-500">{item.trend}</span></CardDescription>
                            <div className="text-sm mt-2 space-y-1">
                                <p><strong>Engagement:</strong> {item.engagement}</p>
                                <p><strong>Competition:</strong> <Badge variant={item.competition === 'High' ? 'destructive' : 'secondary'}>{item.competition}</Badge></p>
                                <p><strong>Relevance to you:</strong> {'⭐'.repeat(item.relevance)}</p>
                                {item.insight && <p className="text-primary pt-1">💡 {item.insight}</p>}
                                <div className="flex flex-wrap gap-1 pt-2">
                                    {item.related.map(tag => <Badge key={tag} variant="outline">{tag}</Badge>)}
                                </div>
                            </div>
                            <div className="flex gap-2 mt-4">
                                <Button size="sm">Use This Tag</Button>
                                <Button size="sm" variant="outline">Save to Collection</Button>
                                <Button size="sm" variant="ghost">View Posts</Button>
                            </div>
                        </Card>
                    ))}
                </CardContent>
            </Card>
        </Section>
        <Section>
            <Card>
                <CardHeader>
                    <CardTitle>Hashtag Suggestions for Your Content</CardTitle>
                    <CardDescription>Based on: "productivity tips for developers"</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {suggestedCombinations.map(combo => (
                        <Card key={combo.title} className="p-4 bg-muted/50">
                            <h4 className="font-semibold">{combo.title}</h4>
                            <p className="text-sm text-primary font-mono my-2">{combo.tags}</p>
                            <div className="text-xs text-muted-foreground">
                                <p><strong>Est. Reach:</strong> {combo.reach}</p>
                                <p><strong>Est. Engagement:</strong> {combo.engagement}</p>
                            </div>
                            <Button size="sm" className="mt-3">Use These</Button>
                        </Card>
                    ))}
                </CardContent>
            </Card>
        </Section>
      </div>

       <div className="grid md:grid-cols-2 gap-8">
        <Section>
            <Card>
                <CardHeader>
                    <CardTitle>Your Hashtag Performance</CardTitle>
                    <CardDescription>Last 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                    <h4 className="font-semibold mb-2">Top Performing</h4>
                    <ul className="space-y-2 text-sm">
                        {yourHashtags.top.map(tag => (
                            <li key={tag.tag} className="flex justify-between items-center p-2 bg-muted/50 rounded-md">
                                <span>{tag.tag}</span>
                                <span className="text-muted-foreground">{tag.uses} uses • <span className="text-green-500 font-semibold">{tag.engagement}</span> engagement</span>
                            </li>
                        ))}
                    </ul>
                     <h4 className="font-semibold mb-2 mt-4">Underperforming</h4>
                    <ul className="space-y-2 text-sm">
                        {yourHashtags.underperforming.map(tag => (
                            <li key={tag.tag} className="flex justify-between items-center p-2 bg-muted/50 rounded-md">
                                <span>{tag.tag}</span>
                                <span className="text-muted-foreground">{tag.uses} uses • <span className="text-red-500 font-semibold">{tag.engagement}</span> engagement</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </Section>
        <Section>
            <Card>
                <CardHeader>
                    <CardTitle>Hashtag Collections</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Card className="p-4">
                        <h4 className="font-semibold">📁 Tech Content (Default)</h4>
                        <div className="flex flex-wrap gap-1 mt-2">
                             <Badge variant="secondary">#Tech</Badge>
                             <Badge variant="secondary">#Coding</Badge>
                             <Badge variant="secondary">#DevLife</Badge>
                             <Badge variant="secondary">#ProductivityTips</Badge>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <Button size="sm">Use</Button>
                            <Button size="sm" variant="outline">Edit</Button>
                        </div>
                    </Card>
                     <Card className="p-4">
                        <h4 className="font-semibold">📁 AI & Innovation</h4>
                         <div className="flex flex-wrap gap-1 mt-2">
                             <Badge variant="secondary">#AI</Badge>
                             <Badge variant="secondary">#MachineLearning</Badge>
                             <Badge variant="secondary">#Innovation</Badge>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <Button size="sm">Use</Button>
                            <Button size="sm" variant="outline">Edit</Button>
                        </div>
                    </Card>
                    <Button variant="outline" className="w-full"><PlusCircle className="mr-2" />Create New Collection</Button>
                </CardContent>
            </Card>
        </Section>
      </div>

    </div>
  );
}
