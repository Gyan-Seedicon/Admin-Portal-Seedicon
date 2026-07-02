import React, { useState, useMemo, useRef, useEffect } from 'react';
import { CONNECTIONS_DATA } from '../constants';
import { Connection, ConnectionType } from '../types';
import { ChevronDownIcon, MoreVerticalIcon } from './Icons';
import { Badge, BadgeVariant } from './ui/Badge';

const TypeBadge: React.FC<{ type: ConnectionType }> = ({ type }) => {
    const colorMap: Record<ConnectionType, BadgeVariant> = {
        [ConnectionType.Investor]: 'purple',
        [ConnectionType.Founder]: 'blue',
        [ConnectionType.Mentor]: 'indigo',
    };
    return <Badge variant={colorMap[type]}>{type}</Badge>;
};

const ActionMenu: React.FC<{ onBlock: () => void }> = ({ onBlock }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={menuRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="p-1.5 rounded-full hover:bg-muted dark:hover:bg-dark-muted">
                <MoreVerticalIcon className="w-4 h-4" />
            </button>
            {isOpen && (
                <div className="absolute z-10 right-0 mt-1 w-32 bg-card dark:bg-dark-card border border-border dark:border-dark-border rounded-md shadow-lg">
                    <button 
                        onClick={() => { onBlock(); setIsOpen(false); }}
                        className="block w-full text-left px-3 py-1.5 text-sm text-red-600 dark:text-red-400 hover:bg-muted dark:hover:bg-dark-muted"
                    >
                        Block user
                    </button>
                </div>
            )}
        </div>
    );
};

export const ConnectionsTable: React.FC = () => {
    const [selectedTypes, setSelectedTypes] = useState<ConnectionType[]>([]);
    const [isTypeDropdownOpen, setTypeDropdownOpen] = useState(false);
    const typeFilterRef = useRef<HTMLDivElement>(null);
    const filterableTypes = Object.values(ConnectionType);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (typeFilterRef.current && !typeFilterRef.current.contains(event.target as Node)) {
                setTypeDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleTypeSelection = (type: ConnectionType) => {
        setSelectedTypes(prev => 
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };

    const filteredConnections = useMemo(() => {
        if (selectedTypes.length === 0) return CONNECTIONS_DATA;
        return CONNECTIONS_DATA.filter(c => selectedTypes.includes(c.type));
    }, [selectedTypes]);
    
    const formatDate = (isoString: string) => new Date(isoString).toLocaleDateString();

    const renderList = (items?: string[]) => items && items.length > 0 ? items.join(', ') : '---';

    return (
        <div className="bg-card dark:bg-dark-card p-6 rounded-lg shadow-sm border border-border dark:border-dark-border animate-fade-in">
             <h2 className="text-lg font-semibold text-primary dark:text-dark-primary mb-4">Connections</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border dark:divide-dark-border">
                    <thead className="bg-muted/50 dark:bg-dark-muted/50">
                        <tr>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Person Name</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Connected On</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">
                                <div className="flex items-center gap-1">
                                    <span>Type of User</span>
                                    <div className="relative" ref={typeFilterRef}>
                                        <button onClick={() => setTypeDropdownOpen(prev => !prev)} className="p-0.5 rounded-sm hover:bg-muted dark:hover:bg-dark-muted" aria-haspopup="true" aria-expanded={isTypeDropdownOpen}>
                                            <ChevronDownIcon className={`w-3.5 h-3.5 transition-transform ${isTypeDropdownOpen ? 'rotate-180' : ''}`} />
                                        </button>
                                        {isTypeDropdownOpen && (
                                            <div className="absolute z-10 top-full mt-1 w-48 bg-card dark:bg-dark-card border border-border dark:border-dark-border rounded-md shadow-lg">
                                                <div className="p-2 space-y-1">
                                                    {filterableTypes.map(type => (
                                                        <label key={type} className="flex items-center space-x-2 text-sm font-normal capitalize p-1 rounded-md hover:bg-muted dark:hover:bg-dark-muted cursor-pointer text-primary dark:text-dark-primary">
                                                            <input type="checkbox" className="w-4 h-4 rounded border-input dark:border-dark-input bg-transparent text-primary dark:text-dark-primary focus:ring-1 focus:ring-blue-500" checked={selectedTypes.includes(type)} onChange={() => handleTypeSelection(type)} />
                                                            <span>{type}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </th>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Location</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Interested Stage</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Interested Industries</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Stage</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Industries</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Yrs of Exp.</th>
                            <th className="px-3 py-2 text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="bg-card dark:bg-dark-card divide-y divide-border dark:divide-dark-border">
                        {filteredConnections.map(conn => (
                            <tr key={conn.id} className="hover:bg-muted/50 dark:hover:bg-dark-muted/50">
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 rounded-full bg-blue-200 dark:bg-blue-800 flex items-center justify-center text-xs font-bold text-blue-800 dark:text-blue-200 shrink-0">{conn.initials}</div>
                                        <span className="font-medium text-primary dark:text-dark-primary text-sm">{conn.name}</span>
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-sm">{formatDate(conn.connectedOn)}</td>
                                <td className="px-3 py-2 whitespace-nowrap"><TypeBadge type={conn.type} /></td>
                                <td className="px-3 py-2 whitespace-nowrap text-sm">{conn.location}</td>
                                <td className="px-3 py-2 whitespace-nowrap text-sm">
                                    {conn.type === ConnectionType.Investor ? renderList(conn.interestedStage) : '---'}
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-sm max-w-[200px] truncate" title={conn.type === ConnectionType.Investor ? renderList(conn.interestedIndustries) : undefined}>
                                    {conn.type === ConnectionType.Investor ? renderList(conn.interestedIndustries) : '---'}
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-sm">
                                    {conn.type === ConnectionType.Founder ? conn.stage : '---'}
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-sm max-w-[200px] truncate" title={(conn.type === ConnectionType.Founder || conn.type === ConnectionType.Mentor) ? renderList(conn.industries) : undefined}>
                                    {(conn.type === ConnectionType.Founder || conn.type === ConnectionType.Mentor) ? renderList(conn.industries) : '---'}
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-sm text-center">
                                    {conn.type === ConnectionType.Mentor ? conn.experience : '---'}
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap text-right">
                                    <ActionMenu onBlock={() => alert(`Block ${conn.name}?`)} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
