
'use client';

import React, { useEffect } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarInset } from "@/components/ui/sidebar";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { doc } from "firebase/firestore";

interface UserProfile {
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl?: string;
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isUserLoading } = useUser();
    const router = useRouter();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'users', user.uid);
    }, [firestore, user]);

    const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userDocRef);

    useEffect(() => {
        if (!isUserLoading && !user) {
            router.push('/login');
            return;
        }
        
        if (!isUserLoading && user && !user.emailVerified) {
            router.push('/login?error=verify-email');
        }
    }, [user, isUserLoading, router]);

    if (isUserLoading || !user || !user.emailVerified || isProfileLoading) {
        return (
            <div className="flex min-h-screen">
                <div className="hidden md:block">
                    <Skeleton className="h-full w-[16rem]" />
                </div>
                <div className="flex-1 p-8 space-y-4">
                    <Skeleton className="h-12 w-1/2" />
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                </div>
            </div>
        );
    }
    
    return (
        <div className="flex min-h-screen">
            <DashboardSidebar userProfile={userProfile} />
            <SidebarInset>
                {children}
            </SidebarInset>
        </div>
    );
}
