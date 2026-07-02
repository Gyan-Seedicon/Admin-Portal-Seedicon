
import React from 'react';
import { UserFeedback } from '../types';
import { CheckCircleIcon, XCircleIcon, ClockIcon } from './Icons';

const FeelingBadge: React.FC<{ feeling: 'Good' | 'Bad' | 'Neutral' }> = ({ feeling }) => {
    const sentimentClasses = {
        Good: 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300',
        Bad: 'bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300',
        Neutral: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300'
    };
    return <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${sentimentClasses[feeling]}`}>{feeling}</span>;
};

const GoalStatus: React.FC<{ goal: 'Yes' | 'No' | 'Partially' }> = ({ goal }) => {
    const goalClasses = {
        Yes: 'text-green-600 dark:text-green-400',
        No: 'text-red-600 dark:text-red-400',
        Partially: 'text-yellow-600 dark:text-yellow-400'
    };
    const goalIcon = {
        Yes: <CheckCircleIcon className="w-4 h-4" />,
        No: <XCircleIcon className="w-4 h-4" />,
        Partially: <ClockIcon className="w-4 h-4" />
    };
    return (
        <div className={`flex items-center gap-1.5 text-sm font-medium ${goalClasses[goal]}`}>
            {goalIcon[goal]}
            <span>{goal}</span>
        </div>
    );
};

interface DeckWaleFeedbackPageProps {
    feedbacks: UserFeedback[];
}

export const DeckWaleFeedbackPage: React.FC<DeckWaleFeedbackPageProps> = ({ feedbacks }) => {
    return (
        <div className="bg-card dark:bg-dark-card p-4 rounded-lg shadow-sm border border-border dark:border-dark-border animate-fade-in">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-border dark:divide-dark-border">
                    <thead className="bg-muted/50 dark:bg-dark-muted/50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">User</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Rating</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Goal Accomplished</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Reason for Rating</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Improvement Suggestion</th>
                        </tr>
                    </thead>
                    <tbody className="bg-card dark:bg-dark-card divide-y divide-border dark:divide-dark-border">
                        {feedbacks.map(feedback => (
                            <tr key={feedback.userId} className="hover:bg-muted/50 dark:hover:bg-dark-muted/50">
                                <td className="px-4 py-3 whitespace-nowrap">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-purple-200 dark:bg-purple-800 flex items-center justify-center text-sm font-bold text-purple-800 dark:text-purple-200 shrink-0">
                                            {feedback.userInitials}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-primary dark:text-dark-primary text-sm">{feedback.userName}</p>
                                            <p className="text-xs text-muted-foreground dark:text-dark-muted-foreground">ID: {feedback.userId}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                    <FeelingBadge feeling={feedback.feeling} />
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                    <GoalStatus goal={feedback.accomplishedGoal} />
                                </td>
                                <td className="px-4 py-3 text-sm text-secondary-foreground dark:text-dark-secondary-foreground max-w-sm">
                                    <p className="truncate" title={feedback.reason}>{feedback.reason}</p>
                                </td>
                                <td className="px-4 py-3 text-sm text-secondary-foreground dark:text-dark-secondary-foreground max-w-sm">
                                    <p className="truncate" title={feedback.improvementSuggestion}>{feedback.improvementSuggestion}</p>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};