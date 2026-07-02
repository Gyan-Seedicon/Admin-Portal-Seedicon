
import React, { useState, useEffect } from 'react';
import { DeckWaleUser, Project, AccountStatus } from '../types';
import { 
    ChevronLeftIcon, ExternalLinkIcon, VideoIcon,
    PdfIcon, ChevronDownIcon, XIcon,
    ChevronRightIcon,
} from './Icons';

interface DeckWaleUserProfileProps {
    user: DeckWaleUser;
    projects: Project[];
    onBack: () => void;
}

const UserSummary: React.FC<{user: DeckWaleUser}> = ({ user }) => {
    const formatRegDate = (isoString: string) => new Date(isoString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    
    return (
        <div className="bg-card dark:bg-dark-card p-5 rounded-xl shadow-md border border-border dark:border-dark-border flex flex-col sm:flex-row items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-purple-200 dark:bg-purple-800 flex items-center justify-center text-2xl font-bold text-purple-800 dark:text-purple-200 shrink-0">{user.initials}</div>
            <div className="flex-grow text-center sm:text-left">
                <h1 className="font-bold text-primary dark:text-dark-primary text-2xl">{user.fullName}</h1>
                <p className="text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{user.email}</p>
            </div>
            <div className="w-full sm:w-px sm:h-12 bg-border dark:bg-dark-border my-2 sm:my-0"></div>
            <div className="flex justify-around sm:justify-start gap-x-8 gap-y-4 text-center sm:text-left">
                <div>
                    <p className="text-xs text-muted-foreground dark:text-dark-muted-foreground uppercase tracking-wider mb-1">Status</p>
                    <span className={`px-2 py-0.5 text-[11px] font-medium rounded-full ${user.accountStatus === AccountStatus.Paid ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'}`}>
                        {user.accountStatus}
                    </span>
                </div>
                <div>
                    <p className="text-xs text-muted-foreground dark:text-dark-muted-foreground uppercase tracking-wider mb-1">Registered</p>
                    <p className="text-sm font-medium text-foreground dark:text-dark-foreground">{formatRegDate(user.registrationDateTime)}</p>
                </div>
            </div>
        </div>
    );
};

const DeckViewerModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
    const slides = project.generatedDeckSlides || [];
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') setCurrentIndex(prev => Math.min(prev + 1, slides.length - 1));
            if (e.key === 'ArrowLeft') setCurrentIndex(prev => Math.max(prev - 1, 0));
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [slides.length, onClose]);
    
    if (slides.length === 0) return null;

    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center animate-fade-in" onClick={onClose}>
            <div className="relative w-full h-full max-w-6xl max-h-[85vh] flex flex-col gap-4" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center px-4">
                    <div className="text-white">
                        <h3 className="font-bold text-lg">{project.name}</h3>
                        <p className="text-sm opacity-80">{project.presentationType}</p>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>

                <div className="relative flex-1 flex items-center justify-center">
                    {currentIndex > 0 && (
                        <button onClick={() => setCurrentIndex(p => p - 1)} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10">
                            <ChevronLeftIcon className="w-6 h-6" />
                        </button>
                    )}
                    <div className="w-full h-full flex items-center justify-center">
                         <img src={slides[currentIndex]} alt={`Slide ${currentIndex + 1}`} className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" />
                    </div>
                    {currentIndex < slides.length - 1 && (
                        <button onClick={() => setCurrentIndex(p => p + 1)} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10">
                            <ChevronRightIcon className="w-6 h-6" />
                        </button>
                    )}
                </div>

                <div className="text-center text-white text-sm font-medium">
                    {currentIndex + 1} / {slides.length}
                </div>
            </div>
        </div>
    );
};


const ProjectDetailPanel: React.FC<{ project: Project, onViewDeck: () => void }> = ({ project, onViewDeck }) => {
    const DetailSection: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
        <div>
            <h4 className="text-[11px] font-semibold uppercase text-muted-foreground dark:text-dark-muted-foreground tracking-wider mb-2">{title}</h4>
            {children}
        </div>
    );
    const DocumentItem: React.FC<{ icon: React.ReactNode; label: string; fileName: string }> = ({ icon, label, fileName }) => (
        <a href="#" className="flex items-center gap-2.5 p-2 rounded-md hover:bg-muted dark:hover:bg-dark-muted transition-colors">
            <div className="shrink-0 text-red-500">{icon}</div>
            <div className="flex-grow overflow-hidden">
                <p className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground">{label}</p>
                <p className="text-sm font-medium text-primary dark:text-dark-primary truncate" title={fileName}>{fileName}</p>
            </div>
        </a>
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 bg-card dark:bg-dark-card">
            <div className="md:col-span-1 p-4">
                 <DetailSection title="Deck Preview">
                    <div 
                        onClick={onViewDeck}
                        className="relative aspect-video bg-muted dark:bg-dark-muted rounded-lg cursor-pointer group overflow-hidden border border-border dark:border-dark-border"
                    >
                        {project.generatedDeckSlides && project.generatedDeckSlides.length > 0 &&
                            <img src={project.generatedDeckSlides[0]} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" alt="Deck preview"/>
                        }
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <VideoIcon className="w-8 h-8 text-white"/>
                            <p className="text-white text-sm font-semibold mt-1">View Deck</p>
                        </div>
                    </div>
                </DetailSection>
            </div>

            <div className="md:col-span-2 border-t md:border-t-0 md:border-l border-border dark:border-dark-border">
                <div className="p-4">
                     <DetailSection title="Core Context">
                        <div className="space-y-1">
                            <DocumentItem icon={<PdfIcon className="w-5 h-5"/>} label="Existing Pitch Deck" fileName={project.existingDeckFileName} />
                             {project.supportDocuments.map((doc, index) => (
                                 <DocumentItem key={index} icon={<PdfIcon className="w-5 h-5"/>} label={doc.type} fileName={doc.fileName} />
                            ))}
                        </div>
                    </DetailSection>
                </div>
            </div>
        </div>
    );
};


export const DeckWaleUserProfile: React.FC<DeckWaleUserProfileProps> = ({ user, projects, onBack }) => {
    const [expandedRows, setExpandedRows] = useState<number[]>([]);
    const [viewingDeck, setViewingDeck] = useState<Project | null>(null);

    const toggleRow = (projectId: number) => {
        setExpandedRows(prev => 
            prev.includes(projectId) ? prev.filter(id => id !== projectId) : [...prev, projectId]
        );
    };

    return (
        <div className="animate-fade-in space-y-6">
            {viewingDeck && <DeckViewerModal project={viewingDeck} onClose={() => setViewingDeck(null)} />}
            
            <button onClick={onBack} className="flex items-center gap-1 text-sm font-medium text-secondary-foreground dark:text-dark-secondary-foreground hover:text-primary dark:hover:text-dark-primary">
                <ChevronLeftIcon className="w-4 h-4" />
                Back to DeckWale Users
            </button>
            
            <UserSummary user={user} />

            <h2 className="text-xl font-bold text-primary dark:text-dark-primary pt-2">Projects ({projects.length})</h2>
            
            <div className="bg-card dark:bg-dark-card rounded-xl shadow-md border border-border dark:border-dark-border animate-fade-in">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-muted/50 dark:bg-dark-muted/50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Project Name</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Industry</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Stage</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Type</th>
                                <th className="px-4 py-3 text-center text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Credits Used</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Company Website</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Generated Pitch Deck</th>
                                <th className="w-16 px-4 py-3 text-center text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border dark:divide-dark-border">
                            {projects.map(project => (
                                <React.Fragment key={project.id}>
                                    <tr className="hover:bg-muted/50 dark:hover:bg-dark-muted/50">
                                        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-primary dark:text-dark-primary">{project.name}</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{project.industry}</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{project.companyStage}</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-foreground dark:text-dark-secondary-foreground">{project.presentationType}</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-foreground dark:text-dark-secondary-foreground text-center">{project.creditsUsed}</td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm">
                                            <a href={project.companyWebsite} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline">
                                                <span>Visit</span> <ExternalLinkIcon className="w-3.5 h-3.5"/>
                                            </a>
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-sm">
                                            <a href={project.generatedDeckUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline">
                                                <span>Link</span> <ExternalLinkIcon className="w-3.5 h-3.5"/>
                                            </a>
                                        </td>
                                        <td className="px-4 py-4 text-center">
                                            <button onClick={() => toggleRow(project.id)} className="p-1.5 rounded-md hover:bg-muted dark:hover:bg-dark-muted text-secondary-foreground dark:text-dark-secondary-foreground">
                                                <ChevronDownIcon className={`w-5 h-5 transition-transform ${expandedRows.includes(project.id) ? 'rotate-180' : ''}`} />
                                            </button>
                                        </td>
                                    </tr>
                                    {expandedRows.includes(project.id) && (
                                        <tr className="bg-muted/30 dark:bg-dark-muted/30">
                                            <td colSpan={8} className="p-0">
                                                <ProjectDetailPanel project={project} onViewDeck={() => setViewingDeck(project)} />
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};