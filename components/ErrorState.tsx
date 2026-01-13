import React from 'react';

interface ErrorStateProps {
    message?: string;
    retry?: () => void;
}

export function ErrorState({
    message = 'Something went wrong. Please try again.',
    retry
}: ErrorStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12">
            <div className="rounded-full bg-red-100 dark:bg-red-900/20 p-3 mb-4">
                <svg
                    className="w-8 h-8 text-red-600 dark:text-red-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                </svg>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 text-center mb-4 max-w-md">
                {message}
            </p>
            {retry && (
                <button
                    onClick={retry}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                    Try Again
                </button>
            )}
        </div>
    );
}
