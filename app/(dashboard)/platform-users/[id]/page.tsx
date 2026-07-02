"use client";

import React, { use } from 'react';
import { useRouter } from 'next/navigation';
import { UserProfile } from '@/components/UserProfile';
import { USERS_DATA } from '@/constants';

interface UserDetailRouteProps {
    params: Promise<{ id: string }>;
}

export default function UserDetailRoute({ params }: UserDetailRouteProps) {
    const router = useRouter();
    const resolvedParams = use(params);
    const userId = Number(resolvedParams.id);

    const user = USERS_DATA.find(u => u.id === userId);

    if (!user) {
        return <div className="text-center p-8 bg-card dark:bg-dark-card rounded-lg border">User not found</div>;
    }

    return (
        <UserProfile 
            user={user} 
            onBack={() => router.push('/platform-users')} 
        />
    );
}
