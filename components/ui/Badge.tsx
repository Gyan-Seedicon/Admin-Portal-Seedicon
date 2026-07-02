import React from 'react';

export type BadgeVariant = 'blue' | 'purple' | 'green' | 'yellow' | 'red' | 'gray' | 'indigo';

interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
    children, 
    variant = 'gray', 
    className = '' 
}) => {
    const variantClasses: Record<BadgeVariant, string> = {
        blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 border border-blue-200/30',
        purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 border border-purple-200/30',
        green: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 border border-green-200/30',
        yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300 border border-yellow-200/30',
        red: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 border border-red-200/30',
        indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 border border-indigo-200/30',
        gray: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border border-gray-200/30',
    };

    return (
        <span className={`px-2 py-0.5 text-[11px] font-medium rounded-full whitespace-nowrap inline-flex items-center justify-center transition-all ${variantClasses[variant]} ${className}`}>
            {children}
        </span>
    );
};
