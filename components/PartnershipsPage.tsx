
import React, { useState } from 'react';
import { StatsCard } from './ui/StatsCard';
import { 
    UsersIcon, CheckCircleIcon, ClockIcon, XCircleIcon, 
    SearchIcon, ExternalLinkIcon, FeedbackIcon, MailIcon, PhoneIcon
} from './Icons';
import { PARTNERS_DATA, PARTNERSHIP_REQUESTS_DATA } from '../constants';
import { Partner, PartnershipStatus, PartnershipRequest, PartnershipRequestStatus } from '../types';

export const PartnershipsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'Existing' | 'Requests'>('Existing');
    const [searchTerm, setSearchTerm] = useState('');
    const [partners, setPartners] = useState<Partner[]>(PARTNERS_DATA);
    const [requests, setRequests] = useState<PartnershipRequest[]>(PARTNERSHIP_REQUESTS_DATA);

    const handlePartnerStatusChange = (id: number, newStatus: PartnershipStatus) => {
        setPartners(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
    };

    const handleRequestStatusChange = (id: number, newStatus: PartnershipRequestStatus) => {
        setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    };

    const stats = {
        total: partners.length + requests.length,
        approved: partners.filter(p => p.status === PartnershipStatus.Approved).length + 
                  requests.filter(r => r.status === PartnershipRequestStatus.Accepted).length,
        pending: partners.filter(p => p.status === PartnershipStatus.Pending).length + 
                 requests.filter(r => r.status === PartnershipRequestStatus.Pending).length,
        suspended: partners.filter(p => p.status === PartnershipStatus.Suspended).length
    };

    const renderExistingPartnersTable = () => (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border dark:divide-dark-border">
                <thead className="bg-muted/50 dark:bg-dark-muted/50">
                    <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Company</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Pending Events</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Partnership Duration</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border dark:divide-dark-border">
                    {partners.filter(p => p.company.toLowerCase().includes(searchTerm.toLowerCase())).map(partner => (
                        <tr key={partner.id} className="hover:bg-muted/30 dark:hover:bg-dark-muted/30 transition-colors">
                            <td className="px-4 py-4 whitespace-nowrap">
                                <span className="text-sm font-medium text-primary dark:text-dark-primary">{partner.company}</span>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                                <div className="relative inline-block text-left">
                                    <select
                                        value={partner.status}
                                        onChange={(e) => handlePartnerStatusChange(partner.id, e.target.value as PartnershipStatus)}
                                        className={`appearance-none px-3 py-1.5 pr-8 text-xs font-medium rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer ${
                                            partner.status === PartnershipStatus.Approved ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' :
                                            partner.status === PartnershipStatus.Pending ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300' :
                                            'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                                        }`}
                                    >
                                        {Object.values(PartnershipStatus).map(status => (
                                            <option key={status} value={status} className="bg-white dark:bg-gray-800 text-primary dark:text-dark-primary">{status}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                    </div>
                                </div>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-sm font-normal text-secondary-foreground dark:text-dark-secondary-foreground">
                                {partner.pendingEvents} Event(s)
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-sm font-normal text-secondary-foreground dark:text-dark-secondary-foreground">
                                {partner.partnershipDuration}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const renderRequestsTable = () => (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border dark:divide-dark-border">
                <thead className="bg-muted/50 dark:bg-dark-muted/50">
                    <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Company</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Partnership Benefits</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Phone No.</th>
                        <th className="px-4 py-3 text-center text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Email ID</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Submitted On</th>
                        <th className="px-4 py-3 text-center text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wide">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border dark:divide-dark-border">
                    {requests.filter(r => r.companyName.toLowerCase().includes(searchTerm.toLowerCase())).map(req => (
                        <tr key={req.id} className="hover:bg-muted/30 dark:hover:bg-dark-muted/30 transition-colors">
                            <td className="px-4 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-primary dark:text-dark-primary">{req.companyName}</span>
                                    <div className="relative group">
                                        <ExternalLinkIcon className="w-4 h-4 text-blue-500 cursor-help" />
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none font-normal shadow-lg border border-white/10">
                                            {req.website}
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-4 py-4">
                                <div className="flex flex-wrap gap-1.5">
                                    {req.benefits.map((b, i) => (
                                        <span key={i} className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 text-xs rounded-sm font-medium whitespace-nowrap border border-blue-100/50 dark:border-blue-800/30">
                                            {b}
                                        </span>
                                    ))}
                                </div>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2 text-sm font-normal text-primary dark:text-dark-primary">
                                    <PhoneIcon className="w-4 h-4 text-secondary-foreground/70" />
                                    <span>{req.phone}</span>
                                </div>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-center">
                                <div className="relative group inline-block">
                                    <MailIcon className="w-4.5 h-4.5 text-blue-500 cursor-help mx-auto" />
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none font-normal shadow-lg border border-white/10">
                                        {req.email}
                                    </div>
                                </div>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                                <div className="relative inline-block text-left">
                                    <select
                                        value={req.status}
                                        onChange={(e) => handleRequestStatusChange(req.id, e.target.value as PartnershipRequestStatus)}
                                        className={`appearance-none px-3 py-1.5 pr-8 text-xs font-medium rounded-full uppercase focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer ${
                                            req.status === PartnershipRequestStatus.Accepted ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' :
                                            req.status === PartnershipRequestStatus.Pending ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300' :
                                            req.status === PartnershipRequestStatus.Potential ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' :
                                            'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                                        }`}
                                    >
                                        {Object.values(PartnershipRequestStatus).map(status => (
                                            <option key={status} value={status} className="bg-white dark:bg-gray-800 text-primary dark:text-dark-primary uppercase">{status}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                    </div>
                                </div>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-xs font-normal text-secondary-foreground dark:text-dark-secondary-foreground">
                                {new Date(req.submittedOn).toLocaleDateString()}
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                                <div className="flex items-center justify-center gap-3.5">
                                    <button className="text-secondary-foreground hover:text-primary transition-colors" title="Comment">
                                        <FeedbackIcon className="w-4.5 h-4.5" />
                                    </button>
                                    <button className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">
                                        View Application
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="space-y-6 animate-fade-in p-1">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div className="space-y-1">
                    <h1 className="text-lg font-medium text-primary dark:text-dark-primary">Partnerships</h1>
                    <p className="text-sm font-normal text-secondary-foreground dark:text-dark-secondary-foreground">Manage all partnership details and events</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <StatsCard title="Total" value={stats.total.toString()} icon={<UsersIcon className="w-5 h-5 text-blue-500" />} />
                    <StatsCard title="Approved" value={stats.approved.toString()} icon={<CheckCircleIcon className="w-5 h-5 text-green-500" />} />
                    <StatsCard title="Pending" value={stats.pending.toString()} icon={<ClockIcon className="w-5 h-5 text-yellow-500" />} />
                    <StatsCard title="Suspended" value={stats.suspended.toString()} icon={<XCircleIcon className="w-5 h-5 text-red-500" />} />
                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                <div className="relative w-full sm:w-72">
                    <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground/50 dark:text-dark-secondary-foreground/50" />
                    <input
                        type="text"
                        placeholder="Search partners..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-3 py-1.5 border border-input dark:border-dark-input rounded-lg bg-card dark:bg-dark-card text-sm font-normal focus:ring-2 focus:ring-ring dark:focus:ring-dark-ring focus:outline-none transition-shadow"
                    />
                </div>
                <button className="w-full sm:w-auto px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95">
                    <span className="text-lg leading-none">+</span> Add new partner
                </button>
            </div>

            <div className="bg-card dark:bg-dark-card rounded-xl shadow-sm border border-border dark:border-dark-border overflow-hidden">
                <div className="border-b border-border dark:border-dark-border px-4">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('Existing')}
                            className={`whitespace-nowrap py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                                activeTab === 'Existing'
                                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                                    : 'border-transparent text-secondary-foreground hover:text-primary dark:hover:text-dark-primary hover:border-gray-300'
                            }`}
                        >
                            Partners
                        </button>
                        <button
                            onClick={() => setActiveTab('Requests')}
                            className={`whitespace-nowrap py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                                activeTab === 'Requests'
                                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                                    : 'border-transparent text-secondary-foreground hover:text-primary dark:hover:text-dark-primary hover:border-gray-300'
                            }`}
                        >
                            New Partnership Request
                        </button>
                    </nav>
                </div>
                <div className="p-0">
                    {activeTab === 'Existing' ? renderExistingPartnersTable() : renderRequestsTable()}
                </div>
            </div>
        </div>
    );
};
