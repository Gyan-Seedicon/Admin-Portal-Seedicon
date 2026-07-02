"use client";

import React, { use } from 'react';
import { useRouter } from 'next/navigation';
import { DeckWaleUserProfile } from '@/components/DeckWaleUserProfile';
import { DECKWALE_USERS_DATA, SAANVI_SHARMA_PROJECTS } from '@/constants';

interface DeckWaleUserDetailProps {
    params: Promise<{ id: string }>;
}

export default function DeckWaleUserDetailRoute({ params }: DeckWaleUserDetailProps) {
    const router = useRouter();
    const resolvedParams = use(params);
    const userId = Number(resolvedParams.id);

    const user = DECKWALE_USERS_DATA.find(u => u.id === userId);

    if (!user) {
        return <div className="text-center p-8 bg-card dark:bg-dark-card rounded-lg border">DeckWale User not found</div>;
    }

    return (
        <DeckWaleUserProfile 
            user={user} 
            projects={SAANVI_SHARMA_PROJECTS}
            onBack={() => router.push('/deckwale')} 
        />
    );
}
