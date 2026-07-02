import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../Icons';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    itemsPerPage: number;
    totalItems: number;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>> | ((page: number | ((prev: number) => number)) => void);
    setItemsPerPage: (rows: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    itemsPerPage,
    totalItems,
    setCurrentPage,
    setItemsPerPage,
}) => {
    const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
    const endIndex = Math.min(currentPage * itemsPerPage, totalItems);

    return (
        <div className="flex flex-col sm:flex-row justify-between items-center pt-3 gap-3">
            <div className="flex items-center gap-1.5 text-xs text-secondary-foreground dark:text-dark-secondary-foreground">
                <span>Rows:</span>
                <select 
                    value={itemsPerPage} 
                    onChange={e => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                    }} 
                    className="p-1 border border-input dark:border-dark-input rounded-md bg-transparent text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer text-primary dark:text-dark-primary"
                >
                    <option value="10" className="bg-card dark:bg-dark-card text-primary dark:text-dark-primary">10</option>
                    <option value="20" className="bg-card dark:bg-dark-card text-primary dark:text-dark-primary">20</option>
                    <option value="50" className="bg-card dark:bg-dark-card text-primary dark:text-dark-primary">50</option>
                </select>
            </div>
            
            <div className="flex items-center gap-4">
                <span className="text-xs text-secondary-foreground dark:text-dark-secondary-foreground font-medium">
                    {startIndex}-{endIndex} of {totalItems}
                </span>
                <div className="flex items-center gap-1">
                    <button 
                        onClick={() => setCurrentPage((p: number) => Math.max(1, p - 1))} 
                        disabled={currentPage === 1 || totalItems === 0} 
                        className="p-1 rounded-md disabled:opacity-30 disabled:cursor-not-allowed hover:bg-muted dark:hover:bg-dark-muted transition-all"
                        aria-label="Previous page"
                    >
                        <ChevronLeftIcon className="w-4 h-4 text-primary dark:text-dark-primary" />
                    </button>
                    <button 
                        onClick={() => setCurrentPage((p: number) => Math.min(totalPages, p + 1))} 
                        disabled={currentPage === totalPages || totalItems === 0} 
                        className="p-1 rounded-md disabled:opacity-30 disabled:cursor-not-allowed hover:bg-muted dark:hover:bg-dark-muted transition-all"
                        aria-label="Next page"
                    >
                        <ChevronRightIcon className="w-4 h-4 text-primary dark:text-dark-primary" />
                    </button>
                </div>
            </div>
        </div>
    );
};
