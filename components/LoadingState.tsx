import React from 'react';

export function LoadingState({ message = 'Loading...' }: { message?: string }) {
    return (
        <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">{message}</p>
        </div>
    );
}

export function SkeletonCard() {
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm animate-pulse">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
                <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3"></div>
            </div>
            <div className="px-6 py-4 space-y-3">
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full"></div>
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6"></div>
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-4/6"></div>
            </div>
        </div>
    );
}
