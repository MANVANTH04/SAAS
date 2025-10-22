
'use client'

import React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Check, Eye, Trash2, Github, Bot } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";


interface UserProfile {
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl?: string;
    bio?: string;
    phone?: string;
    plan?: string;
    planPrice?: number;
    joinedDate?: string;
}

export default function SettingsPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading } = useDoc<UserProfile>(userDocRef);

  const getInitials = (firstName: string, lastName:string) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  }

  if (isLoading || !userProfile) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-8">
        <Skeleton className="h-10 w-1/4" />
        <Skeleton className="h-10 w-full" />
        <Card>
            <CardHeader><Skeleton className="h-8 w-1/3" /></CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                    <Skeleton className="w-20 h-20 rounded-full" />
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-24" />
                        <Skeleton className="h-8 w-24" />
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
                <Skeleton className="h-10 w-full" />
            </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </header>

      <Tabs defaultValue="profile">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-6">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Profile Information</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={userProfile.avatarUrl} />
                  <AvatarFallback>{getInitials(userProfile.firstName, userProfile.lastName)}</AvatarFallback>
                </Avatar>
                <div>
                  <Button>Upload New Photo</Button>
                  <Button variant="ghost">Remove</Button>
                  <p className="text-xs text-muted-foreground mt-1">Recommended: Square image, min 400x400px</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div><label>Full Name *</label><Input defaultValue={`${userProfile.firstName} ${userProfile.lastName}`}/></div>
                <div><label>Email Address *</label><Input defaultValue={userProfile.email} disabled/></div>
              </div>
              <div><label>Bio (Optional)</label><Input defaultValue={userProfile.bio}/></div>
              <div className="grid md:grid-cols-2 gap-4">
                <div><label>Phone Number (Optional)</label><Input defaultValue={userProfile.phone}/></div>
                <div><label>Time Zone</label><Select defaultValue="pst"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="pst">Pacific Time (PT) - UTC-8</SelectItem></SelectContent></Select></div>
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="account" className="mt-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader><CardTitle>Account Details</CardTitle></CardHeader>
              <CardContent className="space-y-1 text-sm">
                <p>Account ID: #SG-47291</p>
                {userProfile.joinedDate && <p>Member since: {new Date(userProfile.joinedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>}
                {userProfile.plan && <p>Current Plan: {userProfile.plan.charAt(0).toUpperCase() + userProfile.plan.slice(1)} (${userProfile.planPrice}/month)</p>}
                <Button variant="link" className="p-0 h-auto">View Billing Details</Button>
              </CardContent>
            </Card>
             <Card>
              <CardHeader><CardTitle>Danger Zone</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                  <p className="text-destructive font-bold">⚠️ Warning: These actions are permanent.</p>
                  <Button variant="outline">Export All Data</Button>
                  <Button variant="destructive"><Trash2/> Delete Account</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <div className="grid gap-6">
            <Card>
                <CardHeader><CardTitle>Change Password</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    <div><label>Current Password *</label><Input type="password" defaultValue="password"/></div>
                    <div><label>New Password *</label><Input type="password" defaultValue="newpassword"/></div>
                    <div><label>Confirm New Password *</label><Input type="password" defaultValue="newpassword"/></div>
                    <Button>Change Password</Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Two-Factor Authentication (2FA)</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    <p className="flex items-center gap-2"><Check className="text-green-500"/> Enabled</p>
                    <p className="text-sm text-muted-foreground">You'll need your password and a code from your authenticator app to sign in.</p>
                    <div className="flex gap-2">
                        <Button variant="outline">Disable 2FA</Button>
                        <Button variant="secondary">View Backup Codes</Button>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Active Sessions</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    <Card><CardContent className="p-4">
                        <p className="font-bold">💻 MacBook Pro (Current session)</p>
                        <p className="text-sm text-muted-foreground">San Francisco, CA • Chrome</p>
                    </CardContent></Card>
                    <Card><CardContent className="p-4 flex justify-between items-center">
                        <div>
                            <p className="font-bold">📱 iPhone 14</p>
                            <p className="text-sm text-muted-foreground">San Francisco, CA • Safari</p>
                        </div>
                        <Button variant="destructive" size="sm">Revoke</Button>
                    </CardContent></Card>
                    <Button variant="outline">Logout All Other Sessions</Button>
                </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="notifications" className="mt-6">
            <Card>
                <CardHeader><CardTitle>Notification Settings</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold">Email Notifications</h3>
                        <div className="space-y-2 mt-2 text-sm">
                            <div className="flex items-center justify-between"><label>Product updates and new features</label><Switch defaultChecked/></div>
                            <div className="flex items-center justify-between"><label>Weekly performance summary</label><Switch defaultChecked/></div>
                            <div className="flex items-center justify-between"><label>Security alerts</label><Switch defaultChecked/></div>
                        </div>
                    </div>
                     <div>
                        <h3 className="font-semibold">In-App Notifications</h3>
                        <div className="space-y-2 mt-2 text-sm">
                            <div className="flex items-center justify-between"><label>Post published successfully</label><Switch defaultChecked/></div>
                            <div className="flex items-center justify-between"><label>New comments on your posts</label><Switch defaultChecked/></div>
                            <div className="flex items-center justify-between"><label>New mentions</label><Switch/></div>
                        </div>
                    </div>
                    <Button>Save Preferences</Button>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="integrations" className="mt-6">
            <Card>
                <CardHeader><CardTitle>Connected Integrations</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                     <Card><CardContent className="p-4 flex justify-between items-center">
                        <div className="flex gap-4 items-center">
                            <Github/>
                            <div>
                                <p className="font-bold">GitHub</p>
                                <p className="text-sm text-muted-foreground">Connected: Oct 1, 2025</p>
                            </div>
                        </div>
                        <Button variant="destructive" size="sm">Disconnect</Button>
                    </CardContent></Card>
                     <Card><CardContent className="p-4 flex justify-between items-center">
                        <div className="flex gap-4 items-center">
                            <Bot/>
                            <div>
                                <p className="font-bold">Slack</p>
                                <p className="text-sm text-muted-foreground">Receive notifications in #social-media channel</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm">Connect</Button>
                    </CardContent></Card>
                </CardContent>
            </Card>
        </TabsContent>
        
        <TabsContent value="preferences" className="mt-6">
             <Card>
                <CardHeader><CardTitle>Appearance</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                     <div><label>Theme</label><Select defaultValue="dark"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="dark">Dark Mode</SelectItem><SelectItem value="light">Light Mode</SelectItem><SelectItem value="system">Auto (match system)</SelectItem></SelectContent></Select></div>
                     <div><label>Accent Color</label>
                        <div className="flex gap-2">
                            <Button size="icon" className="bg-blue-500 hover:bg-blue-600"><Check/></Button>
                            <Button size="icon" className="bg-purple-500 hover:bg-purple-600"></Button>
                            <Button size="icon" className="bg-pink-500 hover:bg-pink-600"></Button>
                            <Button size="icon" className="bg-green-500 hover:bg-green-600"></Button>
                            <Button size="icon" className="bg-orange-500 hover:bg-orange-600"></Button>
                        </div>
                     </div>
                </CardContent>
            </Card>
        </TabsContent>

      </Tabs>
    </div>
  )
}
