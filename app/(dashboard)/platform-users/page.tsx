"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { UsersTable } from '@/components/UsersTable';
import { StatsCard } from '@/components/ui/StatsCard';
import { UsersIcon, ShieldCheckIcon, GraduationCapIcon, LineChartIcon } from '@/components/Icons';
import { User } from '@/types';

export default function PlatformUsersRoute() {
    const router = useRouter();

    const handleUserClick = (user: User) => {
        router.push(`/platform-users/${user.id}`);
    };

    return (
        <div className="space-y-4 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-3">
                <div>
                    <h1 className="text-xl font-bold text-primary dark:text-dark-primary">Platform Users</h1>
                    <p className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground">Manage and monitor all users registered on the Seedicon platform</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <StatsCard title="Total" value="448" icon={<UsersIcon className="w-5 h-5 text-blue-500" />} />
                    <StatsCard title="Investors" value="167" icon={<ShieldCheckIcon className="w-5 h-5 text-green-500" />} />
                    <StatsCard title="Mentors" value="48" icon={<GraduationCapIcon className="w-5 h-5 text-purple-500" />} />
                    <StatsCard title="Entrepreneurs" value="161" icon={<LineChartIcon className="w-5 h-5 text-orange-500" />} />
                </div>
            </div>
            
            <div className="bg-card dark:bg-dark-card p-4 rounded-lg shadow-sm border border-border dark:border-dark-border">
                <UsersTable onUserClick={handleUserClick} />
            </div>
        </div>
    );
}
