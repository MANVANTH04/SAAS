'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { MOCK_DATA } from "@/lib/mock-data"

const invoices = [
  { date: "Oct 15, 2025", id: "#INV-1234", amount: "$29.00", status: "Paid" },
  { date: "Sept 15, 2025", id: "#INV-1233", amount: "$29.00", status: "Paid" },
  { date: "Aug 15, 2025", id: "#INV-1232", amount: "$29.00", status: "Paid" },
];

const plans = [
    { name: "Free", price: "$0/mo", features: ["10 posts", "2 accounts", "1 member"] },
    { name: "Pro", price: "$29/mo", features: ["500 posts", "5 accounts", "5 members"], popular: true },
    { name: "Business", price: "$99/mo", features: ["Unlimited posts", "Unlimited accounts", "20 members", "White label", "API access", "Priority support"] },
    { name: "Enterprise", price: "Custom", features: ["Unlimited everything", "SSO/SAML", "Dedicated support"] },
]

export default function BillingPage() {
  const usage = MOCK_DATA.usage;
  const user = MOCK_DATA.users[0];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Billing & Subscription</h1>
        <p className="text-muted-foreground">Manage your plan and payment methods</p>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Current Plan</CardTitle>
                </CardHeader>
                <CardContent>
                    <Card className="border-primary">
                        <CardHeader>
                            <CardTitle>⭐ {user.plan.charAt(0).toUpperCase() + user.plan.slice(1)} Plan</CardTitle>
                            <CardDescription>${user.planPrice}.00 / month</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm text-muted-foreground">Next billing date: {new Date(user.nextBillingDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                             <div className="flex gap-2 mt-4">
                                <Button>Upgrade Plan</Button>
                                <Button variant="outline">Change to Annual</Button>
                                <Button variant="destructive">Cancel</Button>
                             </div>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Usage This Month</CardTitle>
                    <CardDescription>Billing period: {new Date(usage.currentPeriod.start).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(usage.currentPeriod.end).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} ({usage.currentPeriod.daysRemaining} days remaining)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <p className="text-sm font-medium">AI-Generated Posts: {usage.limits.aiPosts.used} / {usage.limits.aiPosts.limit}</p>
                        <Progress value={usage.limits.aiPosts.percentage} className="mt-1" />
                    </div>
                     <div>
                        <p className="text-sm font-medium">Connected Accounts: {usage.limits.connectedAccounts.used} / {usage.limits.connectedAccounts.limit}</p>
                        <Progress value={usage.limits.connectedAccounts.percentage} className="mt-1" />
                    </div>
                     <div>
                        <p className="text-sm font-medium">Team Members: {usage.limits.teamMembers.used} / {usage.limits.teamMembers.limit} {usage.limits.teamMembers.percentage === 100 && '(At limit)'}</p>
                        <Progress value={usage.limits.teamMembers.percentage} className="mt-1" />
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="font-semibold">Visa ending in 1234</p>
                    <p className="text-sm text-muted-foreground">Expires: 12/2026</p>
                    <div className="flex gap-2 mt-2">
                        <Button size="sm">Update Card</Button>
                        <Button size="sm" variant="ghost">Remove</Button>
                    </div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Billing Information</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="font-semibold">{user.company}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <p className="text-sm text-muted-foreground">123 Main Street, San Francisco, CA 94102</p>
                    <Button size="sm" variant="link" className="p-0 h-auto mt-2">Edit Information</Button>
                </CardContent>
            </Card>
        </div>
      </div>
      
       <Card>
        <CardHeader><CardTitle>Billing History</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell>{invoice.id}</TableCell>
                  <TableCell>{invoice.amount}</TableCell>
                  <TableCell><Badge>{invoice.status}</Badge></TableCell>
                  <TableCell><Button variant="outline" size="sm">PDF</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
