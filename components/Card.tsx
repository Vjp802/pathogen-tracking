import React from 'react';

interface CardProps {
    title?: string;
    children: React.ReactNode;
    className?: string;
    badge?: string;
    badgeColor?: 'blue' | 'green' | 'yellow' | 'red';
}

export function Card({ title, children, className = '', badge, badgeColor = 'blue' }: CardProps) {
    const badgeColors = {
        blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
        green: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
        red: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };

    return (
        <div className={`bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm ${className}`}>
            {title && (
                <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                        {title}
                    </h3>
                    {badge && (
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeColors[badgeColor]}`}>
                            {badge}
                        </span>
                    )}
                </div>
            )}
            <div className="px-6 py-4">
                {children}
            </div>
        </div>
    );
}
