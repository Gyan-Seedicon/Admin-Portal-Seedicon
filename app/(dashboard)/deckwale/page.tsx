"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { DeckWalePage } from '@/components/DeckWalePage';
import { DeckWaleUser } from '@/types';

export default function DeckWaleRoute() {
    const router = useRouter();

    const handleUserClick = (user: DeckWaleUser) => {
        router.push(`/deckwale/${user.id}`);
    };

    return <DeckWalePage onUserClick={handleUserClick} />;
}
