import React, { useState } from 'react';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';
import { PARTNERSHIP_REQUESTS_DATA } from '../constants';
import { SearchInput } from './ui/SearchInput';

export const RequestsPage: React.FC = () => {
    const [subTab, setSubTab] = useState<'Contact' | 'Funding' | 'Gitex'>('Gitex');
    const [searchTerm, setSearchTerm] = useState('');
    const requests = PARTNERSHIP_REQUESTS_DATA;

    const filteredRequests = requests.filter(r => 
        r.requesterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in p-1">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <h1 className="text-lg font-medium text-primary dark:text-dark-primary">Requests</h1>
                <SearchInput 
                    placeholder="Search requests by name, company, or email..."
                    value={searchTerm}
                    onChange={setSearchTerm}
                    className="w-full sm:w-80"
                />
            </div>

            <div className="bg-card dark:bg-dark-card rounded-xl shadow-sm border border-border dark:border-dark-border overflow-hidden">
                <div className="flex flex-col md:flex-row justify-between items-center px-4 pt-4 pb-2 gap-3">
                    <div className="flex bg-[#f1f4f9] dark:bg-dark-muted p-1 rounded-lg gap-1 w-full md:w-auto">
                        <button 
                            onClick={() => setSubTab('Contact')}
                            className={`flex-1 md:flex-none px-4 py-1.5 text-xs font-medium rounded-md transition-colors ${subTab === 'Contact' ? 'bg-white dark:bg-dark-card shadow-sm text-blue-600' : 'text-secondary-foreground hover:bg-muted'}`}
                        >
                            Contact (20)
                        </button>
                        <button 
                            onClick={() => setSubTab('Funding')}
                            className={`flex-1 md:flex-none px-4 py-1.5 text-xs font-medium rounded-md transition-colors ${subTab === 'Funding' ? 'bg-white dark:bg-dark-card shadow-sm text-blue-600' : 'text-secondary-foreground hover:bg-muted'}`}
                        >
                            Funding (8)
                        </button>
                        <button 
                            onClick={() => setSubTab('Gitex')}
                            className={`flex-1 md:flex-none px-4 py-1.5 text-xs font-medium rounded-md transition-colors ${subTab === 'Gitex' ? 'bg-white dark:bg-dark-card shadow-sm text-blue-600' : 'text-secondary-foreground hover:bg-muted'}`}
                        >
                            Gitex (1)
                        </button>
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
                        <div className="flex items-center gap-2 text-xs font-normal text-secondary-foreground dark:text-dark-secondary-foreground">
                            <select className="bg-transparent border-none focus:ring-0 cursor-pointer font-medium text-primary dark:text-dark-primary">
                                <option className="bg-card dark:bg-dark-card">50</option>
                                <option className="bg-card dark:bg-dark-card">100</option>
                            </select>
                            <ChevronDownIcon className="w-3 h-3 -ml-1" />
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-normal text-secondary-foreground dark:text-dark-secondary-foreground">1-{filteredRequests.length} of {filteredRequests.length}</span>
                            <div className="flex items-center gap-2">
                                <button className="p-1 rounded-md text-secondary-foreground/50 cursor-not-allowed"><ChevronLeftIcon className="w-4 h-4" /></button>
                                <button className="p-1 rounded-md text-secondary-foreground/50 cursor-not-allowed"><ChevronRightIcon className="w-4 h-4" /></button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-border dark:divide-dark-border">
                        <thead className="bg-[#f8f9fa] dark:bg-dark-muted/30">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-secondary-foreground/80 dark:text-dark-secondary-foreground uppercase tracking-wide">Name</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-secondary-foreground/80 dark:text-dark-secondary-foreground uppercase tracking-wide border-l border-border dark:border-dark-border">Email</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-secondary-foreground/80 dark:text-dark-secondary-foreground uppercase tracking-wide border-l border-border dark:border-dark-border">Phone No</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-secondary-foreground/80 dark:text-dark-secondary-foreground uppercase tracking-wide border-l border-border dark:border-dark-border">Company</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-secondary-foreground/80 dark:text-dark-secondary-foreground uppercase tracking-wide border-l border-border dark:border-dark-border">Gitex Location</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border dark:divide-dark-border">
                            {filteredRequests.map(req => (
                                <tr key={req.id} className="hover:bg-muted/20 dark:hover:bg-dark-muted/20 transition-colors group">
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full overflow-hidden border border-border dark:border-dark-border shrink-0">
                                                <img src={`https://picsum.photos/seed/${req.id}/32/32`} alt={req.requesterName} className="w-full h-full object-cover" />
                                            </div>
                                            <span className="text-sm font-normal text-primary dark:text-dark-primary">{req.requesterName}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm font-normal text-primary/80 dark:text-dark-primary/80 border-l border-border dark:border-dark-border">
                                        <a href={`mailto:${req.email}`} className="hover:text-blue-500 transition-colors">{req.email}</a>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm font-normal text-primary/80 dark:text-dark-primary/80 border-l border-border dark:border-dark-border">
                                        <a href={`tel:${req.phone}`} className="hover:text-blue-500 transition-colors">{req.phone}</a>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm font-normal text-primary/80 dark:text-dark-primary/80 border-l border-border dark:border-dark-border">
                                        {req.companyName}
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm font-normal text-primary/80 dark:text-dark-primary/80 border-l border-border dark:border-dark-border">
                                        {req.gitexLocation}
                                    </td>
                                </tr>
                            ))}
                            {filteredRequests.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-secondary-foreground dark:text-dark-secondary-foreground text-xs">
                                        No requests found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
