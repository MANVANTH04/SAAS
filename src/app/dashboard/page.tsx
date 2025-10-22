
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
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
import {
  Users,
  MessageCircle,
  TrendingUp,
  BarChart,
  Bot,
  CalendarClock,
  Eye,
  Activity,
  Lightbulb,
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface UserProfile {
    firstName: string;
}

interface DashboardPageProps {
  userProfile: UserProfile;
}

const statsCards = [
  {
    title: 'Posts Published',
    value: '127',
    change: '+15%',
    icon: BarChart,
    period: 'vs last month',
  },
  {
    title: 'Engagement',
    value: '2,847',
    change: '+23%',
    icon: MessageCircle,
    period: 'This week',
  },
  {
    title: 'Reach',
    value: '45,230',
    change: '+18%',
    icon: Eye,
    period: 'This month',
  },
  {
    title: 'Follower Growth',
    value: '+12.5%',
    change: 'Good!',
    icon: Users,
    period: 'This month',
  },
];

const engagementData = [
  { name: 'Oct 1', engagement: 275 },
  { name: 'Oct 5', engagement: 360 },
  { name: 'Oct 10', engagement: 455 },
  { name: 'Oct 15', engagement: 466 },
  { name: 'Oct 20', engagement: 560 },
];

const recentActivity = [
  {
    platform: 'twitter',
    action: 'Posted',
    time: '2 hours ago',
    details: '"🚀 Just launched our new feature..." (127 likes)',
  },
  {
    platform: 'ai',
    action: 'Generated 5 posts',
    time: '5 hours ago',
    details: 'For Twitter, LinkedIn, Facebook',
  },
  {
    platform: 'comment',
    action: 'Sarah replied to comment',
    time: '1 day ago',
    details: 'On: "10 productivity tips..." (Twitter)',
  },
  {
    platform: 'report',
    action: 'Weekly report generated',
    time: '2 days ago',
    details: 'Engagement up 23% from last week',
  },
];

const upcomingPosts = [
  {
    time: '2:00 PM',
    platform: 'Twitter Thread',
    title: '"🧵 5 productivity hacks every dev..."',
  },
  {
    time: '5:30 PM',
    platform: 'LinkedIn',
    title: '"New blog post: How we 10x\'d our growth"',
  },
  {
    time: '8:00 PM',
    platform: 'Facebook',
    title: '"Weekly update"',
  },
];

const aiInsights = [
  'Your thread posts get 3x more engagement than single tweets. Consider posting more threads.',
  'Best time to post: 10:00 AM EST (not 2:00 PM). Your audience is most active in the morning.',
  'Top performing hashtag: #ProductivityTips. Use this in 80% of your posts for max reach.',
  'Engagement trend: ↑ Up 23% this week. Great job! Keep up the momentum.',
];

export default function DashboardPage({ userProfile }: DashboardPageProps) {
  const [currentDateTime, setCurrentDateTime] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const formattedDateTime = new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
      }).format(now);
      setCurrentDateTime(formattedDateTime);
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Welcome back, {userProfile?.firstName || 'User'}! 👋</h1>
        <p className="text-muted-foreground">
          {currentDateTime}
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <card.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">{card.change}</span>{' '}
                {card.period}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance Chart (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="engagement"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Scheduled Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-bold">Today (3 posts)</p>
            <ul className="space-y-2 mt-2 text-sm">
              {upcomingPosts.map((post) => (
                <li key={post.title} className="flex gap-2">
                  <span className="text-muted-foreground">{post.time}</span>
                  <span>{post.title}</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" size="sm" className="w-full mt-4">
              View Full Calendar
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex gap-3 text-sm">
                <Activity className="w-4 h-4 mt-1 text-muted-foreground" />
                <div>
                  <p>
                    <span className="font-semibold">{activity.action}</span>
                    <span className="text-muted-foreground">
                      {' '}
                      • {activity.time}
                    </span>
                  </p>
                  <p className="text-muted-foreground">{activity.details}</p>
                </div>
              </div>
            ))}
            <Button variant="outline" size="sm" className="w-full mt-4">
              View All Activity
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI Insights & Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiInsights.map((insight, i) => (
              <p key={i} className="flex gap-3 text-sm">
                <Lightbulb className="w-4 h-4 mt-1 text-yellow-400 flex-shrink-0" />
                {insight}
              </p>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Usage & Limits</CardTitle>
            <CardDescription>Current Billing Period</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">AI Posts: 247 / 500 used</p>
              <Progress value={49} className="mt-1" />
            </div>
            <div>
              <p className="text-sm font-medium">
                Scheduled Posts: 18 / Unlimited
              </p>
              <Progress value={100} className="mt-1" />
            </div>
            <div>
              <p className="text-sm font-medium">Team Members: 5 / 5</p>
              <Progress value={100} className="mt-1" />
              <p className="text-xs text-muted-foreground mt-1">Upgrade for more</p>
            </div>
            <div className="border-t pt-4">
              <p className="text-sm text-muted-foreground">Resets in: 12 days</p>
              <Button variant="secondary" size="sm" className="w-full mt-2">
                Upgrade Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
