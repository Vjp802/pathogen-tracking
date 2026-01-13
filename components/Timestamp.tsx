interface TimestampProps {
    timestamp?: string;
    label?: string;
}

export function Timestamp({ timestamp, label = 'Data last updated' }: TimestampProps) {
    if (!timestamp) return null;

    const date = new Date(timestamp);
    const formattedTime = date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });

    return (
        <div className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{label}: {formattedTime}</span>
        </div>
    );
}
