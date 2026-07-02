import React from 'react';

interface StatsCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon }) => {
    return (
        <div className="bg-card dark:bg-dark-card p-3 rounded-lg shadow-sm border border-border dark:border-dark-border flex items-center gap-2 hover-lift">
            <div className="p-2 bg-muted dark:bg-dark-muted rounded-lg shrink-0">
                {icon}
            </div>
            <div>
                <p className="text-[11px] font-normal text-secondary-foreground dark:text-dark-secondary-foreground">{title}</p>
                <p className="text-sm font-semibold text-primary dark:text-dark-primary leading-tight mt-0.5">{value}</p>
            </div>
        </div>
    );
};
