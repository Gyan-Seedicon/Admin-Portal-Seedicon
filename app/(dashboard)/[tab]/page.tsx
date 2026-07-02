"use client";

import React, { use } from 'react';

interface TabPlaceholderProps {
    params: Promise<{ tab: string }>;
}

const tabTitles: Record<string, string> = {
    dashboard: 'Dashboard Overview',
    todos: "To-Do's Tracker",
    'potential-companies': 'Potential Companies Database',
    leads: 'Lead Management System',
    articles: 'Article Publisher & Management',
    reports: 'System & Financial Reports',
    feedback: 'User Feedback Desk',
    settlements: 'Financial Settlements Drawer',
    'admin-management': 'Admin Management Console',
};

export default function TabPlaceholder({ params }: TabPlaceholderProps) {
    const resolvedParams = use(params);
    const tabName = resolvedParams.tab;
    const title = tabTitles[tabName] || `Tab: ${tabName}`;

    return (
        <div className="space-y-4 animate-fade-in">
            <div>
                <h1 className="text-xl font-bold capitalize text-primary dark:text-dark-primary">{title}</h1>
                <p className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground">Module is currently loading</p>
            </div>
            <div className="bg-card dark:bg-dark-card p-12 rounded-lg border border-border dark:border-dark-border text-center shadow-sm">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <h2 className="text-md font-semibold text-primary dark:text-dark-primary">Under Construction</h2>
                <p className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground mt-2 max-w-sm mx-auto">
                    The {title} dashboard and its management controls are being integrated. Check back soon!
                </p>
            </div>
        </div>
    );
}
