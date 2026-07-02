import React from 'react';
import { SearchIcon } from '../Icons';

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    value?: string;
    placeholder?: string;
    onChange: (value: string) => void;
    className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
    value,
    placeholder = "Search...",
    onChange,
    className = "",
    ...props
}) => {
    return (
        <div className={`relative flex-grow ${className}`}>
            <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground dark:text-dark-secondary-foreground opacity-60 pointer-events-none" />
            <input
                type="text"
                value={value}
                placeholder={placeholder}
                onChange={e => onChange(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 border border-input dark:border-dark-input rounded-md bg-transparent text-xs text-primary dark:text-dark-primary focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all"
                {...props}
            />
        </div>
    );
};
