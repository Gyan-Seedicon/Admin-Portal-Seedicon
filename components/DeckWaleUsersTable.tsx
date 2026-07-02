import React, { useState, useMemo, useRef, useEffect } from 'react';
import { DECKWALE_USERS_DATA, AARAV_PATEL_PROJECTS, SAANVI_SHARMA_PROJECTS } from '../constants';
import { DeckWaleUser, AccountStatus, SortableDeckWaleUserKeys, Project } from '../types';
import { MailIcon, ChevronDownIcon, CopyIcon } from './Icons';
import { Badge, BadgeVariant } from './ui/Badge';
import { TableHeader } from './ui/TableHeader';
import { Pagination } from './ui/Pagination';
import { SearchInput } from './ui/SearchInput';

interface DeckWaleUsersTableProps {
    onUserClick: (user: DeckWaleUser) => void;
}

const PROJECTS_BY_USER_ID: Record<number, Project[]> = {
    1: AARAV_PATEL_PROJECTS,
    2: SAANVI_SHARMA_PROJECTS,
};
const DECK_TYPES = ['Fundraising Deck', 'Sales Deck', 'Internal Presentation'];

const AccountStatusBadge: React.FC<{ status: AccountStatus }> = ({ status }) => {
    const statusColorMap: Record<AccountStatus, BadgeVariant> = {
        [AccountStatus.Paid]: 'green',
        [AccountStatus.Free]: 'yellow',
    };
    
    return (
        <Badge variant={statusColorMap[status]}>
            {status}
        </Badge>
    );
};

export const DeckWaleUsersTable: React.FC<DeckWaleUsersTableProps> = ({ onUserClick }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: SortableDeckWaleUserKeys; direction: 'ascending' | 'descending' } | null>({key: 'registrationDateTime', direction: 'descending'});
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [selectedDeckTypes, setSelectedDeckTypes] = useState<string[]>([]);
    const [isDeckTypeDropdownOpen, setDeckTypeDropdownOpen] = useState(false);
    const deckTypeFilterRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (deckTypeFilterRef.current && !deckTypeFilterRef.current.contains(event.target as Node)) {
                setDeckTypeDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleDeckTypeSelection = (deckType: string) => {
        setSelectedDeckTypes(prev => 
            prev.includes(deckType) ? prev.filter(r => r !== deckType) : [...prev, deckType]
        );
        setCurrentPage(1);
    };

    const filteredUsers = useMemo(() => {
        return DECKWALE_USERS_DATA.filter(user => {
            const matchesSearch =
                user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email.toLowerCase().includes(searchTerm.toLowerCase());
            const userProjects = PROJECTS_BY_USER_ID[user.id];
            const matchesDeckType = selectedDeckTypes.length === 0 || (userProjects && userProjects.some(p => selectedDeckTypes.includes(p.presentationType)));

            return matchesSearch && matchesDeckType;
        });
    }, [searchTerm, selectedDeckTypes]);

    const sortedUsers = useMemo(() => {
        let sortableUsers = [...filteredUsers];
        if (sortConfig !== null) {
            sortableUsers.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];
                if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
                if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
                return 0;
            });
        }
        return sortableUsers;
    }, [filteredUsers, sortConfig]);

    const requestSort = (key: SortableDeckWaleUserKeys) => {
      let direction: 'ascending' | 'descending' = 'ascending';
      if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
        direction = 'descending';
      }
      setSortConfig({ key, direction });
    };

    const paginatedUsers = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return sortedUsers.slice(startIndex, startIndex + itemsPerPage);
    }, [sortedUsers, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
    
    const formatDateTime = (isoString: string) => {
        const date = new Date(isoString);
        return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    };
    
    return (
        <div className="space-y-3 animate-fade-in">
            <div className="flex flex-col md:flex-row gap-2">
                <SearchInput 
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={val => { setSearchTerm(val); setCurrentPage(1); }}
                />
                <div className="relative" ref={deckTypeFilterRef}>
                    <button 
                        onClick={() => setDeckTypeDropdownOpen(prev => !prev)}
                        className="w-full md:w-48 text-left appearance-none pl-3 pr-8 py-1.5 border border-input dark:border-dark-input rounded-md bg-transparent text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none text-primary dark:text-dark-primary"
                    >
                        {selectedDeckTypes.length > 0 ? `${selectedDeckTypes.length} Deck Type(s)` : 'All Deck Types'}
                    </button>
                    <ChevronDownIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground dark:text-dark-secondary-foreground pointer-events-none" />
                    {isDeckTypeDropdownOpen && (
                        <div className="absolute z-10 top-full mt-1 w-full bg-card dark:bg-dark-card border border-border dark:border-dark-border rounded-md shadow-lg">
                            <div className="p-2 space-y-1">
                                {DECK_TYPES.map(type => (
                                    <label key={type} className="flex items-center space-x-2 text-xs font-normal p-1 rounded-md hover:bg-muted dark:hover:bg-dark-muted cursor-pointer text-primary dark:text-dark-primary">
                                        <input 
                                            type="checkbox" 
                                            className="w-3.5 h-3.5 rounded border-input dark:border-dark-input bg-transparent text-primary dark:text-dark-primary focus:ring-1 focus:ring-blue-500"
                                            checked={selectedDeckTypes.includes(type)}
                                            onChange={() => handleDeckTypeSelection(type)}
                                        />
                                        <span>{type}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border dark:divide-dark-border">
                    <thead className="bg-muted/50 dark:bg-dark-muted/50">
                        <tr>
                            <th className="px-3 py-2 w-8"><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 dark:bg-dark-background dark:border-dark-border" /></th>
                            <TableHeader column="fullName" label="Full Name" sortConfig={sortConfig} requestSort={requestSort} />
                            <th className="px-3 py-2 text-left text-[11px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Email</th>
                            <TableHeader column="registrationDateTime" label="Reg. Date & Time" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="totalProjects" label="Total Projects" sortConfig={sortConfig} requestSort={requestSort} className="text-center"/>
                            <TableHeader column="creditsUsed" label="Total Credit Used" sortConfig={sortConfig} requestSort={requestSort} className="text-center"/>
                            <TableHeader column="accountStatus" label="Account Status" sortConfig={sortConfig} requestSort={requestSort} />
                            <th className="px-3 py-2 text-left text-[11px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Avg. Session Duration</th>
                        </tr>
                    </thead>
                    <tbody className="bg-card dark:bg-dark-card divide-y divide-border dark:divide-dark-border">
                        {paginatedUsers.map(user => (
                            <tr key={user.id} className="hover:bg-muted/50 dark:hover:bg-dark-muted/50 cursor-pointer" onClick={() => onUserClick(user)}>
                                <td className="px-3 py-2 whitespace-nowrap" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 dark:bg-dark-background dark:border-dark-border" /></td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 rounded-full bg-purple-200 dark:bg-purple-800 flex items-center justify-center text-xs font-bold text-purple-800 dark:text-purple-200 shrink-0">{user.initials}</div>
                                        <span className="font-medium text-primary dark:text-dark-primary text-xs">{user.fullName}</span>
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                                    <div className="relative group inline-block">
                                        <a href={`mailto:${user.email}`} className="text-secondary-foreground hover:text-blue-500 dark:text-dark-secondary-foreground dark:hover:text-blue-400">
                                            <MailIcon />
                                        </a>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-primary dark:bg-dark-primary text-card dark:text-dark-card text-[11px] rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity whitespace-nowrap z-10 pointer-events-none">
                                            {user.email}
                                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-primary dark:border-t-dark-primary"></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs">{formatDateTime(user.registrationDateTime)}</td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs text-center">{user.totalProjects}</td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs text-center">{user.creditsUsed.toLocaleString()}</td>
                                <td className="px-3 py-2 whitespace-nowrap"><AccountStatusBadge status={user.accountStatus} /></td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs">{user.sessionDuration}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                itemsPerPage={itemsPerPage}
                totalItems={sortedUsers.length}
                setCurrentPage={setCurrentPage}
                setItemsPerPage={setItemsPerPage}
            />
        </div>
    );
};