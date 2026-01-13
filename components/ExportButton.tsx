'use client';

import React from 'react';
import { downloadCSV } from '@/lib/dataUtils';
import { PathogenData } from '@/lib/types';

interface ExportButtonProps {
    data: PathogenData[];
    filename?: string;
    className?: string;
}

export function ExportButton({
    data,
    filename = 'pathogen-data.csv',
    className = ''
}: ExportButtonProps) {
    const handleExport = () => {
        downloadCSV(data, filename);
    };

    return (
        <button
            onClick={handleExport}
            disabled={data.length === 0}
            className={`flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-zinc-400 disabled:cursor-not-allowed transition-colors text-sm font-medium ${className}`}
        >
            <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
            </svg>
            Export CSV
        </button>
    );
}
