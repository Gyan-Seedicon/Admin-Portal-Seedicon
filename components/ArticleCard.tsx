import React from 'react';
import { Article, ArticleStatus } from '../types';

interface ArticleCardProps {
    article: Article;
    onApprove: (id: number) => void;
    onReject: (id: number) => void;
}

const StatusChip: React.FC<{ status: ArticleStatus }> = ({ status }) => {
    const isPublished = status === ArticleStatus.Published;
    const chipClasses = isPublished 
        ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' 
        : 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300';
    
    return (
        <span className={`absolute top-3 right-3 px-2 py-0.5 text-xs font-semibold rounded-full ${chipClasses}`}>
            {status}
        </span>
    );
};

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onApprove, onReject }) => {
    
    const formatDate = (isoString: string) => {
        return new Date(isoString).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };
    
    return (
        <div className="bg-card dark:bg-dark-card rounded-xl shadow-lg border border-border dark:border-dark-border overflow-hidden flex flex-col h-full transform transition-transform duration-300 hover:-translate-y-1">
            <div className="relative bg-muted dark:bg-dark-muted">
                <img src={article.imageUrl} alt={article.title} className="w-full h-36 object-contain" />
                 <StatusChip status={article.status} />
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="mb-2">
                    <p className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground">{formatDate(article.date)}</p>
                </div>
                <h3 className="text-base font-bold text-primary dark:text-dark-primary mb-1.5">
                    {article.title}
                </h3>
                <p className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground leading-relaxed line-clamp-2 mb-3 flex-grow">
                    {article.excerpt}
                </p>
                {article.status === ArticleStatus.Pending && (
                    <div className="mt-auto pt-3 border-t border-border dark:border-dark-border flex items-center gap-2">
                        <button 
                            onClick={() => onApprove(article.id)}
                            className="flex-1 px-3 py-1 text-xs font-semibold rounded-md bg-green-600 text-white hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 transition-colors"
                        >
                            Approve
                        </button>
                        <button 
                             onClick={() => onReject(article.id)}
                            className="flex-1 px-3 py-1 text-xs font-semibold rounded-md bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                        >
                            Reject
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};