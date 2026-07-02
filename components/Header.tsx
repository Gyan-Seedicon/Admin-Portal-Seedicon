
import React from 'react';
import { SearchIcon, BellIcon, SunIcon, MoonIcon, MenuIcon } from './Icons';

interface HeaderProps {
    isSidebarCollapsed: boolean;
    toggleSidebar: () => void;
    isDarkMode: boolean;
    toggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({ toggleSidebar, isDarkMode, toggleDarkMode }) => {
    return (
        <header className="flex items-center justify-between h-14 px-4 bg-card dark:bg-dark-card border-b border-border dark:border-dark-border shrink-0">
            <div className="flex items-center">
                <button onClick={toggleSidebar} className="p-1.5 -ml-1.5 rounded-full hover:bg-muted dark:hover:bg-dark-muted">
                   <MenuIcon />
                </button>
            </div>
            <div className="flex items-center gap-3">
                <button className="p-1.5 rounded-full hover:bg-muted dark:hover:bg-dark-muted text-secondary-foreground dark:text-dark-secondary-foreground">
                    <SearchIcon />
                </button>
                <button className="p-1.5 rounded-full hover:bg-muted dark:hover:bg-dark-muted text-secondary-foreground dark:text-dark-secondary-foreground">
                    <BellIcon />
                </button>
                <button onClick={toggleDarkMode} className="p-1.5 rounded-full hover:bg-muted dark:hover:bg-dark-muted text-secondary-foreground dark:text-dark-secondary-foreground">
                    {isDarkMode ? <SunIcon /> : <MoonIcon />}
                </button>
                <div className="w-px h-6 bg-border dark:bg-dark-border"></div>
                <div className="flex items-center gap-2">
                     <img src="https://picsum.photos/id/237/40/40" alt="User Avatar" className="w-8 h-8 rounded-full" />
                    <div>
                        <p className="font-semibold text-xs text-primary dark:text-dark-primary">Mohan Das 1</p>
                        <p className="text-[11px] text-secondary-foreground dark:text-dark-secondary-foreground">super admin</p>
                    </div>
                </div>
            </div>
        </header>
    );
};
