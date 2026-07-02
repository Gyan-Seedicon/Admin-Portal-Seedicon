import React from 'react';
import { LIVE_DEALS_DATA } from '../constants';
import { ExternalLinkIcon } from './Icons';

export const LiveDealsTable: React.FC = () => {
    const formatDateTime = (isoString: string) => {
        const date = new Date(isoString);
        return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    };

    return (
        <div className="bg-card dark:bg-dark-card p-6 rounded-lg shadow-sm border border-border dark:border-dark-border animate-fade-in">
            <h2 className="text-lg font-semibold text-primary dark:text-dark-primary mb-4">Live Deal Access</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border dark:divide-dark-border">
                    <thead className="bg-muted/50 dark:bg-dark-muted/50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Company Name</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Accessed On</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">About</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Location</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Founded</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Industry</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Stage</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Funding Ask</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-card dark:bg-dark-card divide-y divide-border dark:divide-dark-border">
                        {LIVE_DEALS_DATA.map(deal => (
                            <tr key={deal.id} className="hover:bg-muted/50 dark:hover:bg-dark-muted/50">
                                <td className="px-4 py-3 whitespace-nowrap">
                                    <div className="flex items-center gap-3">
                                        <img src={deal.companyLogo} alt={deal.companyName} className="w-8 h-8 rounded-md"/>
                                        <span className="font-medium text-primary dark:text-dark-primary text-sm">{deal.companyName}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{formatDateTime(deal.accessedOn)}</td>
                                <td className="px-4 py-3 text-sm text-secondary-foreground dark:text-dark-secondary-foreground max-w-xs truncate" title={deal.about}>{deal.about}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{deal.location}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{deal.foundedYear}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{deal.industry}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{deal.stage}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-primary dark:text-dark-primary">{deal.fundingAsk}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm">
                                    <div className="flex items-center gap-4">
                                        <a href={deal.ndaUrl} className="text-blue-600 dark:text-blue-400 hover:underline">View NDA</a>
                                        <a href={deal.pitchDeckUrl} className="text-blue-600 dark:text-blue-400 hover:underline">View Pitch Deck</a>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
