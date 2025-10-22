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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Search, Check } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { MOCK_DATA } from '@/lib/mock-data';

const teamMembers = MOCK_DATA.teamMembers;
const teamActivity = MOCK_DATA.activityLog.filter(act => act.user !== 'System').slice(0,4);


export default function TeamPage() {
  const currentUser = MOCK_DATA.users[0];
  const usage = MOCK_DATA.usage;

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Team Management</h1>
        <p className="text-muted-foreground">
          Collaborate with your team members
        </p>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Team Overview</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Team Members: {usage.limits.teamMembers.used} / {usage.limits.teamMembers.limit} ({currentUser.plan.charAt(0).toUpperCase() + currentUser.plan.slice(1)} Plan limit)</p>
                <Button variant="link" className="p-0 h-auto">Upgrade to add more</Button>
                <p className="mt-2 text-sm text-muted-foreground">Active: {teamMembers.filter(m => m.status === 'active').length} | Invited: {teamMembers.filter(m => m.status === 'invited').length} | Inactive: 0</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Top Contributor</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="font-bold">🏆 Sarah Smith</p>
                <ul className="text-sm text-muted-foreground">
                    <li>34 posts created</li>
                    <li>Avg engagement: 7.8%</li>
                </ul>
                <Button variant="link" className="p-0 h-auto mt-2">View Detailed Team Analytics</Button>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Approval Workflow</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm flex items-center gap-2"><Check className="text-green-500"/> Require approval before publishing</p>
                <p className="text-sm text-muted-foreground mt-2">Approvers: John Doe</p>
                <Button variant="link" className="p-0 h-auto mt-2">Save Workflow Settings</Button>
            </CardContent>
        </Card>
      </div>

      <Section>
        <Card>
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
             <div className="absolute top-6 right-6 flex gap-2">
                 <Button size="sm" ><PlusCircle className="mr-2" /> Invite Team Member</Button>
             </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {teamMembers.map((member) => (
              <Card key={member.email}>
                <CardContent className="p-6 grid md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-4">
                        <Avatar className={member.avatarColor}>
                            <AvatarFallback>{member.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-bold">{member.name}{member.id === currentUser.id ? ' (You)' : ''}</p>
                            <p className="text-sm text-muted-foreground">{member.email}</p>
                        </div>
                    </div>
                    <div>
                        <p><strong>Role:</strong> <span className="capitalize">{member.role}</span></p>
                        <p><strong>Status:</strong> <Badge variant={member.status === 'active' ? 'default': 'secondary'}>{member.status}</Badge></p>
                        <p className="text-sm text-muted-foreground">Last active: {member.lastActive}</p>
                    </div>
                     <div>
                        <p><strong>Permissions:</strong> {member.role === 'admin' ? 'Full access' : member.role === 'editor' ? 'Create, Edit, Schedule posts' : 'View analytics and posts'}</p>
                        <p className="text-sm text-muted-foreground">Joined: {member.joinedDate}</p>
                    </div>
                    <div>
                        <p><strong>Activity:</strong> {member.postsCreated} posts created, {member.edits} edits</p>
                    </div>
                </CardContent>
                {member.id !== currentUser.id && (
                    <CardContent className="border-t p-4 flex justify-end gap-2">
                        <Select defaultValue={member.role}>
                            <SelectTrigger className="w-[120px]">
                                <SelectValue/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="editor">Editor</SelectItem>
                                <SelectItem value="viewer">Viewer</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button variant="destructive">Remove from Team</Button>
                    </CardContent>
                )}
              </Card>
            ))}
          </CardContent>
        </Card>
      </Section>

      <div className="grid md:grid-cols-2 gap-8">
        <Section>
            <Card>
                <CardHeader><CardTitle>Invite New Member</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Email Address</label>
                        <Input placeholder="new-member@acme.com" />
                    </div>
                     <div>
                        <label className="text-sm font-medium">Role</label>
                        <Select>
                            <SelectTrigger><SelectValue placeholder="Select a role"/></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="admin">Admin - Full access including billing</SelectItem>
                                <SelectItem value="editor">Editor - Create, edit, schedule posts</SelectItem>
                                <SelectItem value="viewer">Viewer - View-only access to analytics</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div>
                        <label className="text-sm font-medium">Personal Message (Optional)</label>
                        <Input placeholder="Hey! Join our team on SocialGenius..." />
                    </div>
                    <Button>Send Invitation</Button>
                </CardContent>
            </Card>
        </Section>
        <Section>
            <Card>
                <CardHeader><CardTitle>Team Activity Log</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    {teamActivity.map(activity => (
                        <div key={activity.id} className="text-sm">
                            <p className="font-semibold">{activity.time}</p>
                            <p className="text-muted-foreground">{activity.user} {activity.action.toLowerCase()} "{activity.details}"</p>
                        </div>
                    ))}
                    <Button variant="outline" className="w-full">View All Activity</Button>
                </CardContent>
            </Card>
        </Section>
      </div>
    </div>
  );
}
