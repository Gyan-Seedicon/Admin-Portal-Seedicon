import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { 
    ChevronLeftIcon, CheckCircleIcon, ExternalLinkIcon, PencilIcon, PinIcon, 
    UserIcon, BriefcaseIcon, GraduationCapIcon, VideoIcon, StarIcon, PresentationIcon 
} from './Icons';
import { LiveDealsTable } from './LiveDealsTable';
import { ConnectionsTable } from './ConnectionsTable';
import { UserArticlesTab } from './UserArticlesTab';


interface UserProfileProps {
    user: User;
    onBack: () => void;
}

// --- RIGHT SIDEBAR COMPONENTS ---

const AdminActions: React.FC = () => {
    const actions = [
        { name: "Founder Status" },
        { name: "Pitch Verification" },
        { name: "Potential Status" },
        { name: "Evaluation Status" },
        { name: "Agreements", sublink: "View Agreement" }
    ];

    return (
        <div>
            <h2 className="text-xl font-bold text-primary dark:text-dark-primary">Admin Actions</h2>
            <div className="mt-4">
                {actions.map((action, index) => (
                    <div key={index} className="flex items-start">
                        <div className="flex flex-col items-center mr-4 mt-1 shrink-0">
                            <div className="w-6 h-6 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
                                <CheckCircleIcon className="w-5 h-5 text-green-500" />
                            </div>
                            {index !== actions.length - 1 && <div className="w-px h-10 bg-gray-200 dark:bg-gray-700"></div>}
                        </div>
                        <div className="flex-1 flex justify-between items-start gap-2 py-1">
                            <div>
                                <p className="text-sm font-medium text-primary dark:text-dark-primary flex items-center gap-1.5">{action.name} <ExternalLinkIcon className="w-3.5 h-3.5 text-secondary-foreground"/></p>
                                {action.sublink && <a href="#" className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"><ExternalLinkIcon className="w-3.5 h-3.5" />{action.sublink}</a>}
                            </div>
                            <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 whitespace-nowrap">Completed</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const InfoGrid: React.FC<{ title: string; data: Record<string, any> }> = ({ title, data }) => (
    <div>
        <h3 className="text-lg font-bold text-primary dark:text-dark-primary mb-3">{title}</h3>
        <div className="space-y-2">
            {Object.entries(data).map(([key, value]) => (
                <div key={key} className="grid grid-cols-[auto_min-content_1fr] items-center gap-x-2 text-sm">
                    <span className="text-secondary-foreground dark:text-dark-secondary-foreground">{key}</span>
                    <span className="text-secondary-foreground dark:text-dark-secondary-foreground">:</span>
                    <span className="font-medium text-primary dark:text-dark-primary">{value}</span>
                </div>
            ))}
        </div>
    </div>
);

const ProfileCompletion: React.FC<{ percentage: number }> = ({ percentage }) => (
     <div>
        <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-bold text-primary dark:text-dark-primary">Profile Completion</h3>
            <span className="font-bold text-primary dark:text-dark-primary text-lg">{percentage}%</span>
        </div>
        <div className="w-full bg-muted dark:bg-dark-muted rounded-full h-2.5">
            <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
        <button className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-md">
            <PencilIcon className="w-4 h-4" />
            Complete Profile
        </button>
    </div>
);

const RightSidebar: React.FC = () => {
    const pitchInfo = { "Uploaded On": "February 28 2025", "Verified By": "Mohan Das 1" };
    const accountInfo = { "Referral Credits": "0", "Registration Date": "28/02/2025", "Approved By": "Mohan Das 1", "Approved On": "28/02/2025" };

    return (
        <div className="bg-card dark:bg-dark-card p-6 rounded-lg shadow-sm border border-border dark:border-dark-border space-y-8 h-full">
            <AdminActions />
            <InfoGrid title="Pitch Information" data={pitchInfo} />
            <InfoGrid title="Account Information" data={accountInfo} />
            <ProfileCompletion percentage={100} />
        </div>
    );
};


// --- LEFT CONTENT COMPONENTS ---

const ProfileSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-card dark:bg-dark-card p-6 rounded-lg shadow-sm border border-border dark:border-dark-border">
        <div className="flex items-center gap-3 mb-4">
            <span className="text-secondary-foreground dark:text-dark-secondary-foreground">{icon}</span>
            <h2 className="text-lg font-semibold text-primary dark:text-dark-primary">{title}</h2>
        </div>
        <div>{children}</div>
    </div>
);

const IntroductionSection: React.FC = () => (
    <ProfileSection title="Introduction" icon={<UserIcon className="w-6 h-6" />}>
        <p className="text-sm text-secondary-foreground dark:text-dark-secondary-foreground leading-relaxed">
            Rajesh is on a mission to bring financial services to the underserved through technology. 
            His startup, Fintech Innovations, is building a suite of mobile-first products for payments, 
            credit, and insurance.
        </p>
    </ProfileSection>
);

const ExperienceItem: React.FC<{logo: React.ReactNode, title: string, company: string, duration: string}> = ({logo, title, company, duration}) => (
    <div className="flex items-start gap-4">
        {logo}
        <div>
            <h4 className="font-semibold text-primary dark:text-dark-primary">{title}</h4>
            <p className="text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{company}</p>
            <p className="text-xs text-muted-foreground dark:text-dark-muted-foreground">{duration}</p>
        </div>
    </div>
);

const ExperienceSection: React.FC = () => (
    <ProfileSection title="Experience" icon={<BriefcaseIcon className="w-6 h-6" />}>
        <div className="space-y-6">
            <ExperienceItem 
                logo={<div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center font-bold text-blue-600 dark:text-blue-300 flex-shrink-0 text-xl">F</div>}
                title="Founder & CEO"
                company="Fintech Innovations"
                duration="2019 - Present"
            />
             <div className="border-t border-border dark:border-dark-border w-full"></div>
            <ExperienceItem 
                logo={<div className="w-12 h-12 bg-white dark:bg-gray-100 border border-border dark:border-dark-border p-1 rounded-lg flex items-center justify-center flex-shrink-0">
                    <img src="https://companieslogo.com/img/orig/PAYTM.NS-60349b17.png?t=1658406184" alt="Paytm" className="h-4 object-contain"/>
                </div>}
                title="Software Engineer"
                company="Paytm"
                duration="2016 - 2019"
            />
        </div>
    </ProfileSection>
);

const EducationSection: React.FC = () => (
    <ProfileSection title="Education" icon={<GraduationCapIcon className="w-6 h-6" />}>
        <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center font-bold text-orange-600 dark:text-orange-300 flex-shrink-0 text-lg">IIT</div>
            <div>
                <h4 className="font-semibold text-primary dark:text-dark-primary">IIT Madras</h4>
                <p className="text-sm text-secondary-foreground dark:text-dark-secondary-foreground">B.Tech, Computer Science</p>
                <p className="text-xs text-muted-foreground dark:text-dark-muted-foreground">2012 - 2016</p>
            </div>
        </div>
    </ProfileSection>
);

const PitchDeckSection: React.FC = () => (
    <ProfileSection title="Pitch Deck" icon={<PresentationIcon className="w-6 h-6" />}>
        <div className="border border-border dark:border-dark-border rounded-lg p-2 group cursor-pointer hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-muted dark:bg-dark-muted rounded-md flex items-center justify-center overflow-hidden">
                <img src="https://placehold.co/600x338/e2e8f0/64748b?text=Pitch+Deck+Thumbnail" alt="Pitch deck thumbnail" className="w-full h-full object-cover" />
            </div>
            <div className="p-2">
                <h4 className="font-semibold text-primary dark:text-dark-primary">Fintech Innovations Pitch Deck.pdf</h4>
                <p className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground">12 Slides - 4.5 MB</p>
            </div>
        </div>
    </ProfileSection>
);

const IntroVideoSection: React.FC = () => (
    <ProfileSection title="Intro Video" icon={<VideoIcon className="w-6 h-6" />}>
        <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden cursor-pointer group">
             <img src="https://images.unsplash.com/photo-1519332978332-434839f58479?q=80&w=1280&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm group-hover:blur-none group-hover:opacity-100 transition-all duration-300"/>
             <div className="bg-black/50 p-4 rounded-full z-10 transition-opacity duration-300 group-hover:opacity-0">
                <VideoIcon className="w-8 h-8 text-white" />
             </div>
        </div>
    </ProfileSection>
);

const VisionMissionSection: React.FC = () => (
    <ProfileSection title="Vision & Mission" icon={<StarIcon className="w-6 h-6" />}>
        <div className="space-y-4">
            <div>
                <h4 className="font-semibold text-primary dark:text-dark-primary">Vision</h4>
                <p className="text-sm text-secondary-foreground dark:text-dark-secondary-foreground italic">To empower every Indian with accessible and affordable financial tools.</p>
            </div>
            <div>
                <h4 className="font-semibold text-primary dark:text-dark-primary">Mission</h4>
                <p className="text-sm text-secondary-foreground dark:text-dark-secondary-foreground italic">To build a secure, scalable, and user-friendly financial platform for the next billion users.</p>
            </div>
        </div>
    </ProfileSection>
);

// --- MAIN PROFILE COMPONENT ---

export const UserProfile: React.FC<UserProfileProps> = ({ user, onBack }) => {
    const [activeRole, setActiveRole] = useState<UserRole>(user.role[0] || UserRole.NotSelected);
    const [activeTab, setActiveTab] = useState('Profile');

    const tabsForRole: Record<UserRole, string[]> = {
        [UserRole.Entrepreneur]: ["Profile", "Posts", "Articles", "Pitch", "Saved", "Connections", "Transaction", "Bookings"],
        [UserRole.Investor]: ["Profile", "Posts", "Articles", "Saved", "Connections", "Services", "Transaction", "Live Deal Access"],
        [UserRole.Mentor]: ["Profile", "Posts", "Articles", "Saved", "Connections", "Services", "Transaction"],
        [UserRole.NotSelected]: ["Profile"],
    };

    const currentTabs = tabsForRole[activeRole] || ["Profile"];
    
    // Reset tab if not available for new role
    if (!currentTabs.includes(activeTab)) {
        setActiveTab("Profile");
    }

    const renderTabContent = () => {
        if (activeTab === 'Profile') {
            return (
                <div className="space-y-6">
                    <IntroductionSection />
                    <ExperienceSection />
                    <EducationSection />
                    <PitchDeckSection />
                    <IntroVideoSection />
                    <VisionMissionSection />
                </div>
            );
        }
        if (activeTab === 'Connections') {
            return <ConnectionsTable />;
        }
        if (activeTab === 'Live Deal Access' && activeRole === UserRole.Investor) {
            return <LiveDealsTable />;
        }
        if (activeTab === 'Articles') {
            return <UserArticlesTab />;
        }
        // Default placeholder for other tabs
        return (
            <div className="bg-card dark:bg-dark-card p-6 rounded-lg shadow-sm border border-border dark:border-dark-border text-center text-secondary-foreground dark:text-dark-secondary-foreground">
               <p>Content for {activeTab} goes here.</p>
            </div>
        );
    };

    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="flex items-center gap-1 text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground hover:text-primary dark:hover:text-dark-primary mb-4">
                <ChevronLeftIcon className="w-4 h-4" />
                Back to Users
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-card dark:bg-dark-card rounded-lg shadow-sm border border-border dark:border-dark-border">
                        <div className="p-6">
                            <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-20 h-20 rounded-full bg-blue-200 dark:bg-blue-800 flex items-center justify-center text-2xl font-bold text-blue-800 dark:text-blue-200 shadow-md shrink-0">
                                        {user.initials}
                                    </div>
                                    <div className="pt-1">
                                        <div className="flex items-center gap-2">
                                            <h1 className="text-2xl font-bold text-primary dark:text-dark-primary">{user.name}</h1>
                                            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300">{activeRole}</span>
                                        </div>
                                        <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-sm text-secondary-foreground dark:text-dark-secondary-foreground mt-2">
                                            <div className="flex items-center gap-1.5"><PinIcon className="w-4 h-4" /> <span>{user.location !== '---' ? user.location : 'Not specified'}</span></div>
                                            <span>320 connections</span>
                                        </div>
                                        {user.role.length > 1 && (
                                            <div className="mt-4">
                                                <div className="inline-flex items-center p-1 bg-muted/60 dark:bg-dark-muted/60 rounded-lg space-x-1 max-w-full overflow-x-auto">
                                                    {user.role.map(role => (
                                                        <button key={role} onClick={() => setActiveRole(role)} className={`px-3 py-1 text-xs font-semibold rounded-md whitespace-nowrap text-center transition-colors duration-200 ${activeRole === role ? 'bg-card dark:bg-dark-background shadow-sm text-primary dark:text-dark-primary' : 'text-secondary-foreground hover:bg-card/50 dark:hover:bg-dark-card/20'}`}>
                                                            View as {role}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-border dark:border-dark-border px-6">
                            <nav className="-mb-px flex space-x-8 overflow-x-auto">
                                {currentTabs.map(tab => (
                                    <button key={tab} onClick={() => setActiveTab(tab)} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab ? 'text-primary dark:text-dark-primary border-primary dark:border-dark-primary' : 'text-secondary-foreground dark:text-dark-secondary-foreground border-transparent hover:text-primary dark:hover:text-dark-primary hover:border-gray-300 dark:hover:border-dark-border'}`}>
                                        {tab}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>
                    
                    {renderTabContent()}

                </div>
                
                <div className="lg:col-span-1">
                     <RightSidebar />
                </div>
            </div>
        </div>
    );
};
