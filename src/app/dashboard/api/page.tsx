'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Eye, Copy, Trash2, Github } from "lucide-react"

export default function APIPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">API Access</h1>
        <p className="text-muted-foreground">Integrate SocialGenius with your own applications</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>API Status</CardTitle>
          <CardDescription>
            Your Plan: Pro | API Access: ⚠️ Limited (Upgrade for full access)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Rate Limits: 1,000 requests per hour</p>
          <p>Usage today: 247 / 10,000 requests</p>
          <Button size="sm" className="mt-2">Upgrade to Business</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Keys</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Production Key</CardTitle>
              <CardDescription>sg_prod_********************</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Button variant="outline" size="sm"><Eye className="mr-2"/>Show Key</Button>
              <Button variant="outline" size="sm"><Copy className="mr-2"/>Copy</Button>
              <Button variant="destructive" size="sm"><Trash2 className="mr-2"/>Delete</Button>
            </CardContent>
          </Card>
          <Button>+ Generate New API Key</Button>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Quick Start</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <h4 className="font-semibold">1. Authentication</h4>
            <pre className="bg-muted p-2 rounded-md text-xs overflow-x-auto">
              <code>{`curl https://api.socialgenius.ai/v1/posts -H "Authorization: Bearer YOUR_API_KEY"`}</code>
            </pre>
            <h4 className="font-semibold">2. Generate Content</h4>
            <pre className="bg-muted p-2 rounded-md text-xs overflow-x-auto">
              <code>{`{
  "platform": "twitter",
  "topic": "productivity tips"
}`}</code>
            </pre>
            <Button>View Full Documentation</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SDKs & Libraries</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Github/> <span>JavaScript / TypeScript</span>
              <Button size="sm" variant="outline" className="ml-auto">View Docs</Button>
            </div>
            <div className="flex items-center gap-2">
              <Github/> <span>Python</span>
              <Button size="sm" variant="outline" className="ml-auto">View Docs</Button>
            </div>
             <div className="flex items-center gap-2">
              <Github/> <span>Ruby</span>
              <Button size="sm" variant="outline" className="ml-auto">View Docs</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
