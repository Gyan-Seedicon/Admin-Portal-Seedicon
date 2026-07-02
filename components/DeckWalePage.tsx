
import React, { useState } from 'react';
import { StatsCard } from './ui/StatsCard';
import { UsersIcon, PresentationIcon, LeadsIcon, ClockIcon } from './Icons';
import { DeckWaleUsersTable } from './DeckWaleUsersTable';
import { DeckWaleUser } from '../types';
import { ALL_DECKWALE_FEEDBACK } from '../constants';
import { DeckWaleFeedbackPage } from './DeckWaleFeedbackPage';

interface DeckWalePageProps {
    onUserClick: (user: DeckWaleUser) => void;
}

export const DeckWalePage: React.FC<DeckWalePageProps> = ({ onUserClick }) => {
    const [activeTab, setActiveTab] = useState<'Users' | 'Feedback' | 'Report Issues'>('Users');

    const renderContent = () => {
        switch (activeTab) {
            case 'Users':
                return (
                    <div className="space-y-4 animate-fade-in">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <StatsCard title="Total Users" value="12" icon={<UsersIcon className="w-5 h-5 text-blue-500" />} />
                            <StatsCard title="Projects Generated" value="73" icon={<PresentationIcon className="w-5 h-5 text-green-500" />} />
                            <StatsCard title="Credit Used" value="2,550" icon={<LeadsIcon className="w-5 h-5 text-purple-500" />} />
                            <StatsCard title="Avg. Session" value="3h 12m" icon={<ClockIcon className="w-5 h-5 text-orange-500" />} />
                        </div>
                        <div className="bg-card dark:bg-dark-card p-4 rounded-lg shadow-sm border border-border dark:border-dark-border">
                            <DeckWaleUsersTable onUserClick={onUserClick} />
                        </div>
                    </div>
                );
            case 'Feedback':
                return <DeckWaleFeedbackPage feedbacks={ALL_DECKWALE_FEEDBACK} />;
            case 'Report Issues':
                return (
                     <div className="text-center py-12 bg-card dark:bg-dark-card rounded-lg border border-border dark:border-dark-border animate-fade-in">
                        <p className="text-secondary-foreground dark:text-dark-secondary-foreground">The "Report Issues" page is under construction.</p>
                    </div>
                );
            default:
                return null;
        }
    }

    return (
        <div className="animate-fade-in space-y-4">
             <div>
                <h1 className="text-xl font-bold text-primary dark:text-dark-primary">DeckWale</h1>
                <p className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground">Monitor users, feedback, and issues for the DeckWale platform</p>
            </div>

            <div className="border-b border-border dark:border-dark-border">
                <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                    <button
                        onClick={() => setActiveTab('Users')}
                        className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                            activeTab === 'Users'
                                ? 'border-primary dark:border-dark-primary text-primary dark:text-dark-primary'
                                : 'border-transparent text-secondary-foreground hover:text-primary dark:hover:text-dark-primary hover:border-gray-300 dark:hover:border-dark-border'
                        }`}
                        aria-current={activeTab === 'Users' ? 'page' : undefined}
                    >
                        Users
                    </button>
                    <button
                        onClick={() => setActiveTab('Feedback')}
                        className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                            activeTab === 'Feedback'
                                ? 'border-primary dark:border-dark-primary text-primary dark:text-dark-primary'
                                : 'border-transparent text-secondary-foreground hover:text-primary dark:hover:text-dark-primary hover:border-gray-300 dark:hover:border-dark-border'
                        }`}
                         aria-current={activeTab === 'Feedback' ? 'page' : undefined}
                    >
                        Feedback
                    </button>
                     <button
                        onClick={() => setActiveTab('Report Issues')}
                        className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                            activeTab === 'Report Issues'
                                ? 'border-primary dark:border-dark-primary text-primary dark:text-dark-primary'
                                : 'border-transparent text-secondary-foreground hover:text-primary dark:hover:text-dark-primary hover:border-gray-300 dark:hover:border-dark-border'
                        }`}
                         aria-current={activeTab === 'Report Issues' ? 'page' : undefined}
                    >
                        Report Issues
                    </button>
                </nav>
            </div>
            
            <div className="pt-2">
                {renderContent()}
            </div>
        </div>
    );
};
