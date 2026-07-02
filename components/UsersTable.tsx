import React, { useState, useMemo, useRef, useEffect } from 'react';
import { USERS_DATA } from '../constants';
import { User, UserRole, UserStatus, SortableUserKeys } from '../types';
import { MailIcon, PhoneIcon, ChevronDownIcon, ClockIcon, CheckCircleIcon, XCircleIcon } from './Icons';
import { Badge, BadgeVariant } from './ui/Badge';
import { TableHeader } from './ui/TableHeader';
import { Pagination } from './ui/Pagination';
import { SearchInput } from './ui/SearchInput';

interface UsersTableProps {
    onUserClick: (user: User) => void;
}

const RoleBadge: React.FC<{ roles: UserRole[] }> = ({ roles }) => {
    if (roles.length === 0 || roles.includes(UserRole.NotSelected)) {
        return <Badge variant="gray">{UserRole.NotSelected}</Badge>;
    }

    const roleColorMap: Record<UserRole, BadgeVariant> = {
        [UserRole.Investor]: 'purple',
        [UserRole.Entrepreneur]: 'blue',
        [UserRole.Mentor]: 'indigo',
        [UserRole.NotSelected]: 'gray',
    };
    
    return (
        <div className="flex items-center gap-1 flex-wrap">
            {roles.map(role => (
                <Badge key={role} variant={roleColorMap[role]}>
                    {role}
                </Badge>
            ))}
        </div>
    );
};

const StatusIndicator: React.FC<{ status: UserStatus }> = ({ status }) => {
    const statusMap = {
        [UserStatus.Approved]: { variant: 'green' as BadgeVariant, icon: <CheckCircleIcon className="w-3.5 h-3.5" /> },
        [UserStatus.Pending]: { variant: 'yellow' as BadgeVariant, icon: <ClockIcon className="w-3.5 h-3.5" /> },
        [UserStatus.Rejected]: { variant: 'red' as BadgeVariant, icon: <XCircleIcon className="w-3.5 h-3.5" /> },
    };
    const { variant, icon } = statusMap[status];
    return (
        <Badge variant={variant} className="gap-1 flex items-center">
            {icon}
            <span>{status}</span>
        </Badge>
    );
};

const ProfileProgressBar: React.FC<{ percentage: number }> = ({ percentage }) => {
    const getColor = (p: number) => {
        if (p < 30) return 'bg-red-500';
        if (p < 70) return 'bg-yellow-500';
        return 'bg-green-500';
    };
    return (
        <div className="flex items-center gap-1.5">
            <div className="w-20 bg-muted dark:bg-dark-muted rounded-full h-1.5 overflow-hidden">
                <div className={`${getColor(percentage)} h-1.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
            </div>
            <span className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground">{percentage}%</span>
        </div>
    );
};

export const UsersTable: React.FC<UsersTableProps> = ({ onUserClick }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [salesPersonFilter, setSalesPersonFilter] = useState('All');
    const [sortConfig, setSortConfig] = useState<{ key: SortableUserKeys; direction: 'ascending' | 'descending' } | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [selectedRoles, setSelectedRoles] = useState<UserRole[]>([]);
    const [isRoleDropdownOpen, setRoleDropdownOpen] = useState(false);
    const roleFilterRef = useRef<HTMLDivElement>(null);

    const salesPeople = ['All', ...Array.from(new Set(USERS_DATA.map(u => u.salesPerson)))];
    const filterableRoles = [UserRole.Entrepreneur, UserRole.Investor, UserRole.Mentor];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (roleFilterRef.current && !roleFilterRef.current.contains(event.target as Node)) {
                setRoleDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleRoleSelection = (role: UserRole) => {
        setSelectedRoles(prev => 
            prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
        );
        setCurrentPage(1);
    };

    const filteredUsers = useMemo(() => {
        return USERS_DATA.filter(user => {
            const matchesSearch =
                user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.role.some(r => r.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesSalesPerson =
                salesPersonFilter === 'All' || user.salesPerson === salesPersonFilter;
            const matchesRole = selectedRoles.length === 0 || user.role.some(r => selectedRoles.includes(r));
            return matchesSearch && matchesSalesPerson && matchesRole;
        });
    }, [searchTerm, salesPersonFilter, selectedRoles]);

    const sortedUsers = useMemo(() => {
        let sortableUsers = [...filteredUsers];
        if (sortConfig !== null) {
            sortableUsers.sort((a, b) => {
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
        } else {
             // Default sort: users with more roles first, then by registration date
            sortableUsers.sort((a, b) => {
                if (b.role.length !== a.role.length) {
                    return b.role.length - a.role.length;
                }
                return new Date(b.regDate).getTime() - new Date(a.regDate).getTime();
            });
        }
        return sortableUsers;
    }, [filteredUsers, sortConfig]);

    const requestSort = (key: SortableUserKeys) => {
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
    
    return (
        <div className="space-y-3 animate-fade-in">
            <div className="flex flex-col md:flex-row gap-2">
                <SearchInput 
                    placeholder="Search users..." 
                    value={searchTerm}
                    onChange={val => { setSearchTerm(val); setCurrentPage(1); }} 
                />
                <div className="relative">
                    <select
                      className="w-full md:w-48 appearance-none pl-3 pr-8 py-1.5 border border-input dark:border-dark-input rounded-md bg-transparent text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none text-primary dark:text-dark-primary cursor-pointer"
                      value={salesPersonFilter}
                      onChange={e => { setSalesPersonFilter(e.target.value); setCurrentPage(1); }}
                    >
                      {salesPeople.map(person => <option key={person} value={person} className="bg-card dark:bg-dark-card">{person === 'All' ? 'All Sales People' : person}</option>)}
                    </select>
                    <ChevronDownIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground dark:text-dark-secondary-foreground pointer-events-none" />
                </div>
            </div>
            
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border dark:divide-dark-border">
                    <thead className="bg-muted/50 dark:bg-dark-muted/50">
                        <tr>
                            <th className="px-3 py-2 text-left w-8"><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 dark:bg-dark-background dark:border-dark-border" /></th>
                            <TableHeader column="name" label="User Name" sortConfig={sortConfig} requestSort={requestSort} />
                            <th className="px-3 py-2 text-left text-[11px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">
                                <div className="flex items-center gap-1">
                                    <span>User Role</span>
                                    <div className="relative" ref={roleFilterRef}>
                                        <button 
                                            onClick={() => setRoleDropdownOpen(prev => !prev)}
                                            className="p-0.5 rounded-sm hover:bg-muted dark:hover:bg-dark-muted"
                                            aria-haspopup="true"
                                            aria-expanded={isRoleDropdownOpen}
                                        >
                                            <ChevronDownIcon className={`w-3 h-3 transition-transform ${isRoleDropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>
                                        {isRoleDropdownOpen && (
                                            <div className="absolute z-10 top-full mt-1 w-48 bg-card dark:bg-dark-card border border-border dark:border-dark-border rounded-md shadow-lg">
                                                <div className="p-2 space-y-1">
                                                    {filterableRoles.map(role => (
                                                        <label key={role} className="flex items-center space-x-2 text-xs font-normal capitalize p-1 rounded-md hover:bg-muted dark:hover:bg-dark-muted cursor-pointer text-primary dark:text-dark-primary">
                                                            <input 
                                                                type="checkbox" 
                                                                className="w-3.5 h-3.5 rounded border-input dark:border-dark-input bg-transparent text-primary dark:text-dark-primary focus:ring-1 focus:ring-blue-500"
                                                                checked={selectedRoles.includes(role)}
                                                                onChange={() => handleRoleSelection(role)}
                                                            />
                                                            <span>{role}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </th>
                            <th className="px-3 py-2 text-left text-[11px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Contact</th>
                            <th className="px-3 py-2 text-left text-[11px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Email</th>
                            <TableHeader column="regDate" label="Reg. Date" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="location" label="User Location" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="profileCompletion" label="Profile Completion" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="status" label="User Status" sortConfig={sortConfig} requestSort={requestSort} />
                            <TableHeader column="credits" label="Credits" sortConfig={sortConfig} requestSort={requestSort} />
                            <th className="px-3 py-2 text-left text-[11px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Activity</th>
                        </tr>
                    </thead>
                    <tbody className="bg-card dark:bg-dark-card divide-y divide-border dark:divide-dark-border">
                        {paginatedUsers.map(user => (
                            <tr key={user.id} className="hover:bg-muted/50 dark:hover:bg-dark-muted/50 cursor-pointer" onClick={() => onUserClick(user)}>
                                <td className="px-3 py-2 whitespace-nowrap" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 dark:bg-dark-background dark:border-dark-border" /></td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 rounded-full bg-blue-200 dark:bg-blue-800 flex items-center justify-center text-xs font-bold text-blue-800 dark:text-blue-200 shrink-0">{user.initials}</div>
                                        <span className="font-medium text-primary dark:text-dark-primary text-xs">{user.name}</span>
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap"><RoleBadge roles={user.role} /></td>
                                <td className="px-3 py-2 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                                    {user.contact ? (
                                        <a href={`tel:${user.email}`} className="text-secondary-foreground hover:text-blue-500 dark:text-dark-secondary-foreground dark:hover:text-blue-400">
                                            <PhoneIcon />
                                        </a>
                                    ) : '---'}
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                                    <a href={`mailto:${user.email}`} className="text-secondary-foreground hover:text-blue-500 dark:text-dark-secondary-foreground dark:hover:text-blue-400" title={user.email}>
                                        <MailIcon />
                                    </a>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs">{new Date(user.regDate).toLocaleDateString()}</td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs">{user.location}</td>
                                <td className="px-3 py-2 whitespace-nowrap"><ProfileProgressBar percentage={user.profileCompletion} /></td>
                                <td className="px-3 py-2 whitespace-nowrap"><StatusIndicator status={user.status} /></td>
                                <td className="px-3 py-2 whitespace-nowrap text-xs">{user.credits}</td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="relative inline-block">
                                        <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                                        {user.activity > 0 && <span className="absolute -top-1.5 -right-2 w-3.5 h-3.5 text-[9px] bg-green-500 text-white rounded-full flex items-center justify-center font-bold leading-none">{user.activity}</span>}
                                    </div>
                                </td>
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
