import { PathogenData, DataFilters, AggregatedMetric } from './types';

/**
 * Filter pathogen data based on provided criteria
 */
export function filterData(
    data: PathogenData[],
    filters: DataFilters
): PathogenData[] {
    let filtered = [...data];

    if (filters.regions && filters.regions.length > 0) {
        filtered = filtered.filter(d => filters.regions!.includes(d.region));
    }

    if (filters.pathogens && filters.pathogens.length > 0) {
        filtered = filtered.filter(d => filters.pathogens!.includes(d.pathogen));
    }

    if (filters.metrics && filters.metrics.length > 0) {
        filtered = filtered.filter(d => filters.metrics!.includes(d.metric));
    }

    if (filters.sources && filters.sources.length > 0) {
        filtered = filtered.filter(d => filters.sources!.includes(d.source));
    }

    if (filters.startDate) {
        filtered = filtered.filter(d => d.date >= filters.startDate!);
    }

    if (filters.endDate) {
        filtered = filtered.filter(d => d.date <= filters.endDate!);
    }

    return filtered;
}

/**
 * Validate pathogen data object
 */
export function validatePathogenData(data: any): data is PathogenData {
    return (
        typeof data.source === 'string' &&
        typeof data.pathogen === 'string' &&
        typeof data.region === 'string' &&
        typeof data.date === 'string' &&
        typeof data.metric === 'string' &&
        typeof data.value === 'number' &&
        typeof data.unit === 'string' &&
        ['high', 'medium', 'low'].includes(data.quality_flag)
    );
}

/**
 * Calculate trend from time series data
 */
export function calculateTrend(values: number[]): 'up' | 'down' | 'stable' {
    if (values.length < 2) return 'stable';

    const recent = values[values.length - 1];
    const previous = values[values.length - 2];
    const threshold = 0.05; // 5% threshold for stability

    const change = (recent - previous) / previous;

    if (Math.abs(change) < threshold) return 'stable';
    return change > 0 ? 'up' : 'down';
}

/**
 * Calculate percentage change
 */
export function calculatePercentChange(current: number, previous: number): number {
    if (previous === 0) return 0;
    return ((current - previous) / previous) * 100;
}

/**
 * Aggregate data by pathogen and region
 */
export function aggregateData(data: PathogenData[]): AggregatedMetric[] {
    const grouped = new Map<string, PathogenData[]>();

    // Group by pathogen-region-metric combination
    data.forEach(item => {
        const key = `${item.pathogen}-${item.region}-${item.metric}`;
        if (!grouped.has(key)) {
            grouped.set(key, []);
        }
        grouped.get(key)!.push(item);
    });

    const aggregated: AggregatedMetric[] = [];

    grouped.forEach((items, key) => {
        // Sort by date
        items.sort((a, b) => a.date.localeCompare(b.date));

        if (items.length === 0) return;

        const values = items.map(i => i.value);
        const current = values[values.length - 1];
        const previous = values.length > 1 ? values[values.length - 2] : current;

        aggregated.push({
            pathogen: items[0].pathogen,
            region: items[0].region,
            metric: items[0].metric,
            current,
            previous,
            trend: calculateTrend(values),
            percentChange: calculatePercentChange(current, previous),
            sparklineData: values.slice(-7) // Last 7 data points
        });
    });

    return aggregated;
}

/**
 * Calculate top trending (rising and falling) pathogens
 * Based on delta between last 2 data points
 */
export function calculateTopTrending(data: PathogenData[], limit: number = 5): {
    rising: import('./types').TrendingMetric[];
    falling: import('./types').TrendingMetric[];
} {
    const grouped = new Map<string, PathogenData[]>();

    // Group by pathogen-region-metric combination
    data.forEach(item => {
        const key = `${item.pathogen}-${item.region}-${item.metric}`;
        if (!grouped.has(key)) {
            grouped.set(key, []);
        }
        grouped.get(key)!.push(item);
    });

    const trending: import('./types').TrendingMetric[] = [];

    grouped.forEach((items) => {
        // Sort by date
        items.sort((a, b) => a.date.localeCompare(b.date));

        if (items.length < 2) return;

        // Get last 2 points
        const current = items[items.length - 1];
        const previous = items[items.length - 2];

        const delta = current.value - previous.value;
        const percentChange = calculatePercentChange(current.value, previous.value);

        trending.push({
            pathogen: current.pathogen,
            region: current.region,
            metric: current.metric,
            current: current.value,
            previous: previous.value,
            delta,
            percentChange,
            trend: delta > 0 ? 'up' : delta < 0 ? 'down' : 'stable'
        });
    });

    // Sort by absolute delta (larger changes = more trending)
    const sorted = trending.sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));

    // Get top rising (positive delta)
    const rising = sorted
        .filter(t => t.delta > 0)
        .slice(0, limit);

    // Get top falling (negative delta)
    const falling = sorted
        .filter(t => t.delta < 0)
        .slice(0, limit);

    return { rising, falling };
}


/**
 * Convert data to CSV format
 */
export function convertToCSV(data: PathogenData[]): string {
    if (data.length === 0) return '';

    // Headers
    const headers = ['Source', 'Pathogen', 'Region', 'Date', 'Metric', 'Value', 'Unit', 'Quality Flag'];

    // Rows
    const rows = data.map(item => [
        item.source,
        item.pathogen,
        item.region,
        item.date,
        item.metric,
        item.value.toString(),
        item.unit,
        item.quality_flag
    ]);

    // Combine
    const csvRows = [headers, ...rows];
    return csvRows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
}

/**
 * Generate download blob for CSV
 */
export function downloadCSV(data: PathogenData[], filename: string = 'pathogen-data.csv'): void {
    const csv = convertToCSV(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');

    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    } catch (error) {
        return 'Invalid date';
    }
}

/**
 * Format number with commas
 */
export function formatNumber(num: number | undefined | null): string {
    if (num === undefined || num === null || isNaN(num)) return '0';
    return num.toLocaleString('en-US');
}
