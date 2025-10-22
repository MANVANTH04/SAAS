
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useState } from 'react';
import { Twitter, Linkedin, Facebook } from 'lucide-react';

const scheduledPosts = {
  '2025-10-20': [
    { time: '10:00 AM', platform: 'twitter', content: 'Monday motivation: 5 ways to start...', status: 'Published' },
    { time: '2:00 PM', platform: 'twitter', content: '🧵 5 productivity hacks every dev...', status: 'Scheduled' },
    { time: '5:30 PM', platform: 'linkedin', content: 'New blog post: How we 10x\'d our growth', status: 'Scheduled' },
  ],
  '2025-10-21': [
    { time: '9:00 AM', platform: 'facebook', content: 'Weekly update video', status: 'Scheduled' },
  ]
};

const platformIcons = {
  twitter: <Twitter className="w-4 h-4 text-blue-500" />,
  linkedin: <Linkedin className="w-4 h-4 text-blue-700" />,
  facebook: <Facebook className="w-4 h-4 text-blue-600" />,
};

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date('2025-10-20'));

  const selectedDateString = date ? date.toISOString().split('T')[0] : '';
  const postsForSelectedDate = scheduledPosts[selectedDateString as keyof typeof scheduledPosts] || [];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Content Calendar</h1>
        <p className="text-muted-foreground">
          Plan, schedule, and visualize your content pipeline
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-2">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="w-full"
              />
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle>
                Schedule for {date ? date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : 'Select a date'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {postsForSelectedDate.length > 0 ? (
                postsForSelectedDate.map((post, index) => (
                  <Card key={index} className="p-3">
                    <div className="flex items-start gap-3">
                      {platformIcons[post.platform as keyof typeof platformIcons]}
                      <div>
                        <p className="font-bold">{post.time} <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${post.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>{post.status}</span></p>
                        <p className="text-sm text-muted-foreground">{post.content}</p>
                        <div className="flex gap-2 mt-2">
                          <Button variant="ghost" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm">Reschedule</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground">No posts scheduled for this date.</p>
              )}
               <Button className="w-full mt-4">
                + Schedule a New Post
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
