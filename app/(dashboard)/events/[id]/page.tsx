"use client";

import React, { use } from 'react';
import { useRouter } from 'next/navigation';
import { EventUserProfile } from '@/components/EventUserProfile';
import { EVENT_USERS_DATA } from '@/constants';

interface EventUserDetailRouteProps {
    params: Promise<{ id: string }>;
}

export default function EventUserDetailRoute({ params }: EventUserDetailRouteProps) {
    const router = useRouter();
    const resolvedParams = use(params);
    const userId = Number(resolvedParams.id);
    
    const user = EVENT_USERS_DATA.find(u => u.id === userId);

    if (!user) {
        return <div className="text-center p-8 bg-card dark:bg-dark-card rounded-lg border">Event User not found</div>;
    }

    return (
        <EventUserProfile 
            user={user} 
            onBack={() => router.push('/events')} 
        />
    );
}
