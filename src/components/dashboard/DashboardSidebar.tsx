
'use client'

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarProvider,
} from "@/components/ui/sidebar"
import {
    Home,
    Sparkles,
    Calendar,
    Users,
    BarChart2,
    MessageSquare,
    FileText,
    Paintbrush,
    Search,
    Shield,
    Settings,
    CreditCard,
    Code,
    LogOut,
    ChevronUp,
} from "lucide-react"
import { Bot } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Button } from "../ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/firebase";

const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/dashboard/generate", label: "Content Generator", icon: Sparkles },
    { href: "/dashboard/calendar", label: "Calendar", icon: Calendar },
    { href: "/dashboard/accounts", label: "Social Accounts", icon: Users },
    { href: "/dashboard/analytics", label: "Analytics", icon: BarChart2 },
    { href: "/dashboard/engagement", label: "Engagement", icon: MessageSquare },
    { href: "/dashboard/templates", label: "Templates", icon: FileText },
    { href: "/dashboard/brand-voice", label: "Brand Voice", icon: Paintbrush },
    { href: "/dashboard/competitors", label: "Competitor Analysis", icon: Search },
    { href: "/dashboard/hashtags", label: "Hashtag Research", icon: Shield },
    { href: "/dashboard/team", label: "Team", icon: Users },
];

const settingsItems = [
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
    { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
    { href: "/dashboard/api", label: "API", icon: Code },
];

interface UserProfile {
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl?: string;
}

interface DashboardSidebarProps {
    userProfile: UserProfile | null;
}

export default function DashboardSidebar({ userProfile }: DashboardSidebarProps) {
    const pathname = usePathname();
    const auth = useAuth();

    const getInitials = (firstName: string, lastName: string) => {
        const firstInitial = firstName ? firstName.charAt(0).toUpperCase() : '';
        const lastInitial = lastName ? lastName.charAt(0).toUpperCase() : '';
        return `${firstInitial}${lastInitial}`;
    }

    return (
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader>
                    <div className="flex items-center gap-2">
                        <Bot className="w-6 h-6 text-primary" />
                        <span className="font-semibold text-lg">SocialGenius</span>
                    </div>
                </SidebarHeader>
                <SidebarContent className="p-2">
                    <SidebarGroup>
                        <SidebarMenu>
                            {menuItems.map((item) => (
                                <SidebarMenuItem key={item.href}>
                                    <Link href={item.href} className="w-full">
                                        <SidebarMenuButton
                                            isActive={pathname === item.href}
                                            tooltip={item.label}
                                        >
                                            <item.icon />
                                            <span>{item.label}</span>
                                        </SidebarMenuButton>
                                    </Link>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>

                    <SidebarGroup>
                        <SidebarGroupLabel>Settings</SidebarGroupLabel>
                        <SidebarMenu>
                             {settingsItems.map((item) => (
                                <SidebarMenuItem key={item.href}>
                                    <Link href={item.href} className="w-full">
                                        <SidebarMenuButton
                                            isActive={pathname === item.href}
                                            tooltip={item.label}
                                        >
                                            <item.icon />
                                            <span>{item.label}</span>
                                        </SidebarMenuButton>
                                    </Link>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>

                    <div className="mt-auto">
                        <Card className="m-2 bg-primary/10 border-primary/20">
                            <CardContent className="p-3 text-center">
                                <h4 className="font-bold">Upgrade to Pro</h4>
                                <p className="text-xs text-muted-foreground mb-2">Unlock unlimited posts & more.</p>
                                <Button size="sm" className="w-full">
                                    <ChevronUp className="mr-2" />
                                    Upgrade Now
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                </SidebarContent>
                <SidebarFooter>
                    <div className="flex items-center gap-3 p-2">
                        <Avatar>
                            <AvatarImage src={userProfile?.avatarUrl} alt={`${userProfile?.firstName} ${userProfile?.lastName}`} />
                            <AvatarFallback>
                                {userProfile ? getInitials(userProfile.firstName, userProfile.lastName) : 'U'}
                            </AvatarFallback>
                        </Avatar>
                        <div className="text-sm overflow-hidden">
                            <p className="font-semibold truncate">{userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : 'User'}</p>
                            <p className="text-xs text-muted-foreground truncate">{userProfile?.email || ''}</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" className="m-2" onClick={() => auth.signOut()}>
                        <LogOut />
                    </Button>
                </SidebarFooter>
            </Sidebar>
        </SidebarProvider>
    )
}
