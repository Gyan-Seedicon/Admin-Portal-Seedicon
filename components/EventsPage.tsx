import React, { useMemo } from 'react';
import { EventsTable } from './EventsTable';
import { StatsCard } from './ui/StatsCard';
import { UsersIcon, ShieldCheckIcon, LineChartIcon } from './Icons';
import { EVENT_USERS_DATA } from '../constants';
import { EventUser } from '../types';

interface EventsPageProps {
    onUserClick?: (user: EventUser) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onUserClick }) => {
    const totalUsers = EVENT_USERS_DATA.length;
    const totalHosted = EVENT_USERS_DATA.reduce((acc, user) => acc + user.eventsHosted, 0);
    const totalAttended = EVENT_USERS_DATA.reduce((acc, user) => acc + user.eventsAttended, 0);

    return (
        <>
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-3">
                <div>
                  <h1 className="text-xl font-bold text-primary dark:text-dark-primary">Events</h1>
                  <p className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground">Manage and monitor event participants and their statistics</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <StatsCard title="Total Users" value={totalUsers.toString()} icon={<UsersIcon className="w-5 h-5 text-blue-500" />} />
                    <StatsCard title="Hosted Events" value={totalHosted.toString()} icon={<ShieldCheckIcon className="w-5 h-5 text-green-500" />} />
                    <StatsCard title="Attended Events" value={totalAttended.toString()} icon={<LineChartIcon className="w-5 h-5 text-orange-500" />} />
                </div>
            </div>
            
            <div className="bg-card dark:bg-dark-card p-4 rounded-lg shadow-sm border border-border dark:border-dark-border">
                <EventsTable onEventUserClick={onUserClick} />
            </div>
        </>
    );
};
