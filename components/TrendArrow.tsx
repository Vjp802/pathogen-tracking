import React from 'react';

interface TrendArrowProps {
    trend: 'up' | 'down' | 'stable';
    value?: number;
    className?: string;
}

export function TrendArrow({ trend, value, className = '' }: TrendArrowProps) {
    const colors = {
        up: 'text-red-600',
        down: 'text-green-600',
        stable: 'text-zinc-500'
    };

    const icons = {
        up: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
        ),
        down: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
        ),
        stable: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
            </svg>
        )
    };

    return (
        <div className={`flex items-center gap-1 ${colors[trend]} ${className}`}>
            {icons[trend]}
            {value !== undefined && (
                <span className="text-sm font-medium">
                    {value > 0 ? '+' : ''}{value.toFixed(1)}%
                </span>
            )}
        </div>
    );
}
