import React from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '../Icons';

interface TableHeaderProps<T> {
    column: T;
    label: string;
    sortConfig: { key: T; direction: 'ascending' | 'descending' } | null;
    requestSort: (key: T) => void;
    className?: string;
}

export function TableHeader<T>({ 
    column, 
    label, 
    sortConfig, 
    requestSort, 
    className = '' 
}: TableHeaderProps<T>) {
    const isSorted = sortConfig?.key === column;
    
    return (
        <th
            className={`px-3 py-2 text-left text-[11px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider cursor-pointer hover:bg-muted/30 dark:hover:bg-dark-muted/30 transition-colors select-none ${className}`}
            onClick={() => requestSort(column)}
        >
            <div className="flex items-center gap-1 justify-start">
                <span>{label}</span>
                <span className="inline-flex shrink-0">
                    {isSorted ? (
                        sortConfig.direction === 'ascending' ? (
                            <ChevronUpIcon className="w-3 h-3 text-primary dark:text-dark-primary" />
                        ) : (
                            <ChevronDownIcon className="w-3 h-3 text-primary dark:text-dark-primary" />
                        )
                    ) : (
                        <ChevronDownIcon className="w-3 h-3 opacity-20" />
                    )}
                </span>
            </div>
        </th>
    );
}
