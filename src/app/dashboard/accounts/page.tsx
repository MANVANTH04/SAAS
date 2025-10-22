'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import {
  Facebook,
  Instagram,
  Linkedin,
  Power,
  RefreshCcw,
  Settings,
  Twitter,
  AlertTriangle,
  Rss,
  Zap,
  Ticket,
  Music,
  MessageCircle,
  Pin,
  AtSign,
  Check,
} from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Icons } from '@/components/shared/Icons';

export default function SocialAccountsPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Connected Accounts</h1>
        <p className="text-muted-foreground">
          Manage all your social media connections
        </p>
      </header>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Connected Accounts (3/5)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Card>
              <CardContent className="p-6 grid md:grid-cols-3 gap-6">
                <div className="flex items-center gap-4">
                  <Twitter className="w-8 h-8 text-blue-500" />
                  <div>
                    <p className="font-bold">Twitter/X</p>
                    <p className="text-sm text-muted-foreground">@johndoe</p>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>12,547 followers</p>
                  <p>Connected Oct 1, 2025</p>
                  <p>Last post: 2 hours ago</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" /> Posting enabled
                  </p>
                  <p className="text-sm flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" /> Analytics
                    enabled
                  </p>
                  <p className="text-sm flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" /> Engagement
                    tracking
                  </p>
                </div>
              </CardContent>
              <CardContent className="border-t p-4 flex justify-end gap-2">
                <Button variant="outline" size="sm">
                  <RefreshCcw className="mr-2" /> Reconnect
                </Button>
                <Button variant="ghost" size="sm">
                  <Settings className="mr-2" /> View Settings
                </Button>
                <Button variant="destructive" size="sm">
                  <Power className="mr-2" /> Disconnect
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 grid md:grid-cols-3 gap-6">
                <div className="flex items-center gap-4">
                  <Linkedin className="w-8 h-8 text-blue-700" />
                  <div>
                    <p className="font-bold">LinkedIn</p>
                    <p className="text-sm text-muted-foreground">
                      John Doe (john-doe)
                    </p>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>3,241 connections</p>
                  <p>Connected Sep 15, 2025</p>
                  <p>Last post: 1 day ago</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" /> Posting enabled
                  </p>
                  <p className="text-sm flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" /> Analytics
                    enabled
                  </p>
                  <p className="text-sm flex items-center gap-2 text-yellow-600">
                    <AlertTriangle className="w-4 h-4" /> Token expires in 45
                    days
                  </p>
                </div>
              </CardContent>
              <CardContent className="border-t p-4 flex justify-end gap-2">
                <Button variant="outline" size="sm">
                  <RefreshCcw className="mr-2" /> Refresh Token
                </Button>
                <Button variant="ghost" size="sm">
                  <Settings className="mr-2" /> View Settings
                </Button>
                <Button variant="destructive" size="sm">
                  <Power className="mr-2" /> Disconnect
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 grid md:grid-cols-3 gap-6">
                <div className="flex items-center gap-4">
                  <Facebook className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="font-bold">Facebook Page</p>
                    <p className="text-sm text-muted-foreground">
                      Acme Corp Official
                    </p>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>8,923 followers</p>
                  <p>Connected Aug 20, 2025</p>
                  <p>Last post: 3 days ago</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" /> Posting enabled
                  </p>
                  <p className="text-sm flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" /> Analytics
                    enabled
                  </p>
                  <p className="text-sm flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" /> All permissions
                    granted
                  </p>
                </div>
              </CardContent>
              <CardContent className="border-t p-4 flex justify-end gap-2">
                <Button variant="outline" size="sm">
                  <RefreshCcw className="mr-2" /> Reconnect
                </Button>
                <Button variant="ghost" size="sm">
                  <Settings className="mr-2" /> View Settings
                </Button>
                <Button variant="destructive" size="sm">
                  <Power className="mr-2" /> Disconnect
                </Button>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </Section>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Add New Account</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Card className="flex flex-col items-center justify-center p-4 text-center">
              <Instagram className="w-8 h-8 text-pink-500 mb-2" />
              <p className="font-semibold">Instagram</p>
              <Button size="sm" className="mt-2">
                Connect
              </Button>
              <p className="text-xs text-muted-foreground mt-1">Pro Plan</p>
            </Card>
            <Card className="flex flex-col items-center justify-center p-4 text-center">
              <Music className="w-8 h-8 mb-2" />
              <p className="font-semibold">TikTok</p>
              <Button size="sm" className="mt-2">
                Connect
              </Button>
              <p className="text-xs text-muted-foreground mt-1">Business</p>
            </Card>
            <Card className="flex flex-col items-center justify-center p-4 text-center">
              <Icons.reddit className="w-8 h-8 text-orange-500 mb-2" />
              <p className="font-semibold">Reddit</p>
              <Button size="sm" className="mt-2">
                Connect
              </Button>
              <p className="text-xs text-muted-foreground mt-1">Free</p>
            </Card>
            <Card className="flex flex-col items-center justify-center p-4 text-center">
              <Icons.discord className="w-8 h-8 text-indigo-500 mb-2" />
              <p className="font-semibold">Discord</p>
              <Button size="sm" className="mt-2">
                Connect
              </Button>
              <p className="text-xs text-muted-foreground mt-1">Free</p>
            </Card>
            <Card className="flex flex-col items-center justify-center p-4 text-center">
              <Pin className="w-8 h-8 text-red-600 mb-2" />
              <p className="font-semibold">Pinterest</p>
              <Button size="sm" className="mt-2" disabled>
                Connect
              </Button>
              <p className="text-xs text-muted-foreground mt-1">Coming Soon</p>
            </Card>
            <Card className="flex flex-col items-center justify-center p-4 text-center">
              <AtSign className="w-8 h-8 mb-2" />
              <p className="font-semibold">Threads</p>
              <Button size="sm" className="mt-2">
                Connect
              </Button>
              <p className="text-xs text-muted-foreground mt-1">Beta</p>
            </Card>
          </CardContent>
        </Card>
      </Section>

      <div className="grid md:grid-cols-2 gap-8">
        <Section>
          <Card>
            <CardHeader>
              <CardTitle>Account Limits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Your current plan: <span className="font-bold">Pro</span>{' '}
                ($29/month)
              </p>
              <div>
                <p className="mb-1">Connected accounts: 3 / 5</p>
                <Progress value={60} />
              </div>
              <div>
                <p>Need more accounts?</p>
                <Button variant="link" className="p-0">
                  Upgrade to Business
                </Button>
                <ul className="text-sm text-muted-foreground list-disc pl-5">
                  <li>Unlimited connected accounts</li>
                  <li>Priority posting</li>
                  <li>Advanced analytics</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </Section>
        <Section>
          <Card>
            <CardHeader>
              <CardTitle>Account Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="flex items-center gap-2 text-green-600">
                <Check /> All accounts connected successfully
              </p>
              <p className="flex items-center gap-2 text-green-600">
                <Check /> No authentication errors
              </p>
              <p className="flex items-center gap-2 text-yellow-600">
                <AlertTriangle /> LinkedIn token expires soon (refresh in 30
                days)
              </p>
              <p className="flex items-center gap-2 text-green-600">
                <Check /> All posting permissions granted
              </p>
              <div className="border-t pt-4 mt-4">
                <p className="text-sm text-muted-foreground">
                  Last sync: 2 minutes ago
                </p>
                <Button variant="outline" size="sm" className="mt-2">
                  <RefreshCcw className="mr-2" /> Sync All Accounts Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </Section>
      </div>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Posting Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Default posting behavior:</h3>
              <div className="flex items-center space-x-2 mt-2">
                <Checkbox id="cross-post" defaultChecked />
                <label htmlFor="cross-post">
                  Cross-post to all connected accounts
                </label>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <Checkbox id="adapt-content" defaultChecked />
                <label htmlFor="adapt-content">
                  Adapt content for each platform
                </label>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <Checkbox id="primary-only" />
                <label htmlFor="primary-only">
                  Post to primary account only (set in Settings)
                </label>
              </div>
            </div>
            <div>
              <h3 className="font-semibold">Auto-retry failed posts:</h3>
              <div className="flex items-center space-x-2 mt-2">
                <Checkbox id="auto-retry" defaultChecked />
                <label htmlFor="auto-retry">
                  Enabled (retry up to 3 times)
                </label>
              </div>
            </div>
            <div>
              <h3 className="font-semibold">Posting hours restriction:</h3>
              <div className="flex items-center space-x-2 mt-2">
                <Checkbox id="time-restriction" />
                <label htmlFor="time-restriction">
                  Only post between 9:00 AM and 9:00 PM
                </label>
              </div>
            </div>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
