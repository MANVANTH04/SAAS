'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Users,
  MessageCircle,
  Share2,
  Eye,
  Clock,
  DollarSign,
  Download,
  Mail,
  FileText,
} from 'lucide-react';

const kpiData = [
  { title: 'Total Users', value: '12,458', change: '+12.5%', icon: Users },
  { title: 'Engagement', value: '2,847', change: '+23.4%', icon: MessageCircle },
  { title: 'Shares', value: '456', change: '+18.2%', icon: Share2 },
  { title: 'Reach', value: '45,230', change: '+15.7%', icon: Eye },
  {
    title: 'Avg. Time',
    value: '5m 32s',
    change: '+22.1%',
    icon: Clock,
  },
  {
    title: 'Est. Value',
    value: '$2,847',
    change: '+28.9%',
    icon: DollarSign,
  },
];

const engagementData = [
  { date: 'Oct 1', Likes: 220, Comments: 40, Shares: 15, Total: 275 },
  { date: 'Oct 5', Likes: 280, Comments: 60, Shares: 20, Total: 360 },
  { date: 'Oct 10', Likes: 350, Comments: 80, Shares: 25, Total: 455 },
  { date: 'Oct 15', Likes: 347, Comments: 89, Shares: 30, Total: 466 },
  { date: 'Oct 20', Likes: 410, Comments: 110, Shares: 40, Total: 560 },
];

const trafficData = [
  { name: 'Direct', value: 35, fill: '#8884d8' },
  { name: 'Organic', value: 28, fill: '#82ca9d' },
  { name: 'Social', value: 20, fill: '#ffc658' },
  { name: 'Referral', value: 12, fill: '#ff8042' },
  { name: 'Email', value: 5, fill: '#00C49F' },
];

const topPostsData = [
  { name: '5 productivity hacks...', engagement: 847 },
  { name: "How we 10x'd growth", engagement: 623 },
  { name: 'Behind the scenes...', engagement: 412 },
  { name: 'Industry trends 2025', engagement: 387 },
  { name: 'Monday motivation', engagement: 345 },
];

const contentTypeData = [
  { name: 'Threads', engagement: 8.5, fill: '#8884d8' },
  { name: 'Videos', engagement: 7.2, fill: '#82ca9d' },
  { name: 'Images', engagement: 5.8, fill: '#ffc658' },
  { name: 'Text Only', engagement: 3.4, fill: '#ff8042' },
  { name: 'Polls', engagement: 2.9, fill: '#00C49F' },
];

export default function AnalyticsPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">
          Analytics Dashboard
        </h1>
        <p className="text-muted-foreground">
          Track performance across all platforms
        </p>
      </header>

      <Card>
        <CardContent className="p-4 flex flex-wrap items-center gap-4">
          <div>
            <Select defaultValue="30">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 Days</SelectItem>
                <SelectItem value="30">Last 30 Days</SelectItem>
                <SelectItem value="90">Last 90 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline">Custom Range</Button>
          <div className="text-sm text-muted-foreground">
            Oct 1, 2025 - Oct 20, 2025 (20 days)
          </div>
          <div className="ml-auto flex gap-2">
            <Select defaultValue="all">
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Content Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="posts">Posts</SelectItem>
                <SelectItem value="threads">Threads</SelectItem>
                <SelectItem value="videos">Videos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-green-500">{kpi.change} vs previous</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Engagement Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="Likes"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="Comments"
                  stroke="#82ca9d"
                />
                <Line type="monotone" dataKey="Shares" stroke="#ffc658" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  dataKey="value"
                  label={(entry) => `${entry.name} ${entry.value}%`}
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Content Performance by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={contentTypeData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={80}
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip />
                <Bar dataKey="engagement" fill="#8884d8" radius={[0, 4, 4, 0]}>
                  {contentTypeData.map((entry, index) => (
                    <div
                      key={`cell-${index}`}
                      style={{ backgroundColor: entry.fill }}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Best Times to Post</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-muted-foreground h-[300px] flex items-center justify-center">
              [Heatmap visualization coming soon]
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Export Reports</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
          <Button>
            <FileText className="mr-2" /> Export PDF
          </Button>
          <Button variant="outline">
            <Download className="mr-2" /> Export CSV
          </Button>
          <Button variant="ghost">
            <Mail className="mr-2" /> Email Report
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
