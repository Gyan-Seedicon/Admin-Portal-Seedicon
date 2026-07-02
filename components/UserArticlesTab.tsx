import React, { useState, useMemo } from 'react';
import { ARTICLES_DATA } from '../constants';
import { Article, ArticleStatus } from '../types';
import { ArticleCard } from './ArticleCard';
import { ChevronDownIcon } from './Icons';

export const UserArticlesTab: React.FC = () => {
    const [articles, setArticles] = useState<Article[]>(ARTICLES_DATA);
    const [statusFilter, setStatusFilter] = useState<ArticleStatus | 'All'>('All');
    const [sortOrder, setSortOrder] = useState<'latest' | 'oldest'>('latest');

    const handleApprove = (id: number) => {
        setArticles(prev => prev.map(a => a.id === id ? { ...a, status: ArticleStatus.Published } : a));
    };

    const handleReject = (id: number) => {
        // For this demo, we'll remove the article from the view upon rejection.
        setArticles(prev => prev.filter(a => a.id !== id));
    };
    
    const filteredAndSortedArticles = useMemo(() => {
        let result = articles;

        if (statusFilter !== 'All') {
            result = result.filter(a => a.status === statusFilter);
        }

        result.sort((a, b) => {
            const dateA = new Date(a.date).getTime();
            const dateB = new Date(b.date).getTime();
            return sortOrder === 'latest' ? dateB - dateA : dateA - dateB;
        });

        return result;
    }, [articles, statusFilter, sortOrder]);

    const filterOptions: {label: string, value: ArticleStatus | 'All'}[] = [
        { label: 'All Articles', value: 'All' },
        { label: 'Published', value: ArticleStatus.Published },
        { label: 'Pending', value: ArticleStatus.Pending },
    ];
    
    return (
        <div className="animate-fade-in space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 p-4 bg-card dark:bg-dark-card rounded-lg border border-border dark:border-dark-border">
                <div className="flex items-center gap-2 overflow-x-auto">
                    {filterOptions.map(option => (
                        <button 
                            key={option.value}
                            onClick={() => setStatusFilter(option.value)}
                            className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
                                statusFilter === option.value 
                                ? 'bg-primary text-primary-foreground dark:bg-dark-primary dark:text-dark-primary-foreground' 
                                : 'bg-muted hover:bg-muted/80 dark:bg-dark-muted dark:hover:bg-dark-muted/80 text-secondary-foreground dark:text-dark-secondary-foreground'
                            }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
                 <div className="relative">
                    <select
                      className="w-full sm:w-40 appearance-none pl-3 pr-8 py-1.5 border border-input dark:border-dark-input rounded-md bg-transparent text-xs focus:ring-2 focus:ring-ring dark:focus:ring-dark-ring focus:outline-none"
                      value={sortOrder}
                      onChange={e => setSortOrder(e.target.value as 'latest' | 'oldest')}
                    >
                      <option value="latest">Sort by Latest</option>
                      <option value="oldest">Sort by Oldest</option>
                    </select>
                    <ChevronDownIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-foreground dark:text-dark-secondary-foreground pointer-events-none" />
                </div>
            </div>
            
            {filteredAndSortedArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredAndSortedArticles.map(article => (
                        <ArticleCard 
                            key={article.id} 
                            article={article} 
                            onApprove={handleApprove}
                            onReject={handleReject}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-card dark:bg-dark-card rounded-lg border border-border dark:border-dark-border">
                    <p className="text-secondary-foreground dark:text-dark-secondary-foreground">No articles found for the selected filter.</p>
                </div>
            )}
        </div>
    );
};
