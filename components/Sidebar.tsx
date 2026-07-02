"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    DashboardIcon, TodoIcon, PlatformUsersIcon, PotentialCompaniesIcon, LeadsIcon, EventsIcon, PresentationIcon,
    PartnershipsIcon, ArticlesIcon, ReportsIcon, RequestsIcon, FeedbackIcon, SettlementsIcon,
    AdminManagementIcon, ChevronLeftIcon, ChevronRightIcon,
} from './Icons';

interface SidebarProps {
    isCollapsed: boolean;
    setCollapsed: (isCollapsed: boolean) => void;
}

const navItems = [
    { icon: <DashboardIcon />, name: 'Dashboard', id: 'dashboard' },
    { icon: <TodoIcon />, name: 'To-Do\'s', id: 'todos' },
    { icon: <PlatformUsersIcon />, name: 'Platform Users', id: 'platform-users' },
    { icon: <PresentationIcon />, name: 'DeckWale', id: 'deckwale' },
    { icon: <PotentialCompaniesIcon />, name: 'Potential Companies', id: 'potential-companies' },
    { icon: <LeadsIcon />, name: 'Leads', id: 'leads' },
    { icon: <EventsIcon />, name: 'Events', id: 'events' },
    { icon: <PartnershipsIcon />, name: 'Partnerships', id: 'partnerships' },
    { icon: <ArticlesIcon />, name: 'Articles', id: 'articles' },
    { icon: <ReportsIcon />, name: 'Reports', id: 'reports' },
    { icon: <RequestsIcon />, name: 'Requests', id: 'requests' },
    { icon: <FeedbackIcon />, name: 'Feedback', id: 'feedback' },
    { icon: <SettlementsIcon />, name: 'Settlements', id: 'settlements' },
];

const NavItem: React.FC<{item: typeof navItems[0]; isCollapsed: boolean; isActive: boolean}> = ({ item, isCollapsed, isActive }) => (
     <Link 
        href={`/${item.id}`} 
        className={`flex items-center p-2 rounded-lg transition-colors text-sm ${isActive ? 'bg-muted dark:bg-dark-muted text-primary dark:text-dark-primary font-semibold' : 'text-secondary-foreground dark:text-dark-secondary-foreground hover:bg-muted/50 dark:hover:bg-dark-muted/50'}`}
     >
        <span className="shrink-0">{item.icon}</span>
        {!isCollapsed && <span className="ml-2 whitespace-nowrap">{item.name}</span>}
    </Link>
)

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setCollapsed }) => {
    const pathname = usePathname();

    return (
        <aside className={`flex flex-col bg-card dark:bg-dark-card border-r border-border dark:border-dark-border transition-all duration-300 ease-in-out ${isCollapsed ? 'w-16' : 'w-60'}`}>
            <div className={`flex items-center border-b border-border dark:border-dark-border p-3 h-14 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                {!isCollapsed && <h1 className="text-lg font-bold">SEEDICON <span className="font-normal">Admin</span></h1>}
                <button onClick={() => setCollapsed(!isCollapsed)} className="p-1 rounded-full hover:bg-muted dark:hover:bg-dark-muted">
                    {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                </button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                {navItems.map(item => {
                    const isActive = pathname === `/${item.id}` || pathname.startsWith(`/${item.id}/`);
                    return (
                        <NavItem 
                            key={item.name} 
                            item={item} 
                            isCollapsed={isCollapsed}
                            isActive={isActive}
                        />
                    );
                })}
            </nav>
            <div className="p-3 border-t border-border dark:border-dark-border">
                 <Link href="/admin-management" className={`flex items-center p-2 rounded-lg transition-colors border border-border dark:border-dark-border text-secondary-foreground dark:text-dark-secondary-foreground hover:bg-muted/50 dark:hover:bg-dark-muted/50 text-sm ${isCollapsed ? 'justify-center' : ''}`}>
                    <AdminManagementIcon />
                    {!isCollapsed && <span className="ml-2 whitespace-nowrap">Admin Management</span>}
                </Link>
            </div>
        </aside>
    );
};
