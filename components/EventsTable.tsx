import React, { useState, useMemo } from 'react';
import { EVENT_USERS_DATA } from '../constants';
import { EventUser, SortableEventKeys } from '../types';
import { MailIcon, PhoneIcon } from './Icons';
import { TableHeader } from './ui/TableHeader';
import { Pagination } from './ui/Pagination';
import { SearchInput } from './ui/SearchInput';

interface EventsTableProps {
    onEventUserClick?: (eventUser: EventUser) => void;
}

export const EventsTable: React.FC<EventsTableProps> = ({ onEventUserClick }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: SortableEventKeys; direction: 'ascending' | 'descending' } | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    const filteredEvents = useMemo(() => {
        return EVENT_USERS_DATA.filter(event => {
            return event.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                   event.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                   event.phone.toLowerCase().includes(searchTerm.toLowerCase());
        });
    }, [searchTerm]);

    const sortedEvents = useMemo(() => {
        let sortableEvents = [...filteredEvents];
        if (sortConfig !== null) {
            sortableEvents.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];

                if (aValue < bValue) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (aValue > bValue) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableEvents;
    }, [filteredEvents, sortConfig]);

    const requestSort = (key: SortableEventKeys) => {
      let direction: 'ascending' | 'descending' = 'ascending';
      if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
        direction = 'descending';
      }
      setSortConfig({ key, direction });
    };

    const paginatedEvents = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return sortedEvents.slice(startIndex, startIndex + itemsPerPage);
    }, [sortedEvents, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(sortedEvents.length / itemsPerPage);
    
    return (
        <div className="space-y-3 animate-fade-in">
            <div className="flex flex-col md:flex-row gap-2">
                <SearchInput 
                    placeholder="Search by name, email or phone..."
                    value={searchTerm}
                    onChange={val => { setSearchTerm(val); setCurrentPage(1); }}
                />
            </div>
            
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border dark:divide-dark-border">
                    <thead className="bg-muted/50 dark:bg-dark-muted/50">
                        <tr>
                            <th className="px-3 py-2 text-left w-8"><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 dark:bg-dark-background dark:border-dark-border" /></th>
                            <TableHeader column="name" label="User" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="email" label="Email" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="phone" label="Phone" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="joinedOn" label="Joined On" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="eventsHosted" label="Hosted" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="eventsAttended" label="Attended" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="revenue" label="Revenue" sortConfig={sortConfig} requestSort={requestSort} />
                        </tr>
                    </thead>
                    <tbody className="bg-card dark:bg-dark-card divide-y divide-border dark:divide-dark-border">
                        {paginatedEvents.map(user => (
                            <tr key={user.id} className="hover:bg-muted/50 dark:hover:bg-dark-muted/50 cursor-pointer" onClick={() => onEventUserClick && onEventUserClick(user)}>
                                <td className="px-3 py-2 whitespace-nowrap" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 dark:bg-dark-background dark:border-dark-border" /></td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-1.5">
                                        <span className="font-medium text-primary dark:text-dark-primary text-xs">{user.name}</span>
                                        {user.linkedin && (
                                            <a href={`https://${user.linkedin}`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="text-secondary-foreground hover:text-blue-600 dark:text-dark-secondary-foreground dark:hover:text-blue-400 transition-colors">
                                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                                            </a>
                                        )}
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs text-secondary-foreground dark:text-dark-secondary-foreground" onClick={(e) => e.stopPropagation()}>
                                    <a href={`mailto:${user.email}`} className="hover:text-blue-500 transition-colors flex items-center gap-1">
                                        <MailIcon />
                                        <span>{user.email}</span>
                                    </a>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs text-secondary-foreground dark:text-dark-secondary-foreground" onClick={(e) => e.stopPropagation()}>
                                    <a href={`tel:${user.phone}`} className="hover:text-blue-500 transition-colors flex items-center gap-1">
                                        <PhoneIcon />
                                        <span>{user.phone}</span>
                                    </a>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs text-secondary-foreground dark:text-dark-secondary-foreground">
                                    {new Date(user.joinedOn).toLocaleDateString()} {new Date(user.joinedOn).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs">
                                    <span className="font-medium">{user.eventsHosted}</span>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs">
                                    <span className="font-medium">{user.eventsAttended}</span>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs">
                                    <span className="font-semibold text-green-600 dark:text-green-400">
                                        ${user.revenue.toLocaleString()}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {paginatedEvents.length === 0 && (
                            <tr>
                                <td colSpan={8} className="px-3 py-4 text-center text-xs text-secondary-foreground dark:text-dark-secondary-foreground">
                                    No users found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                itemsPerPage={itemsPerPage}
                totalItems={sortedEvents.length}
                setCurrentPage={setCurrentPage}
                setItemsPerPage={setItemsPerPage}
            />
        </div>
    );
};
