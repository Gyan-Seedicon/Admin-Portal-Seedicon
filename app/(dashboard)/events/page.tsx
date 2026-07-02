"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { EventsPage } from '@/components/EventsPage';
import { EventUser } from '@/types';

export default function EventsRoute() {
    const router = useRouter();
    
    const handleUserClick = (user: EventUser) => {
        router.push(`/events/${user.id}`);
    };

    return <EventsPage onUserClick={handleUserClick} />;
}
