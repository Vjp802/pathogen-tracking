import { PathogenData } from '@/lib/types';
import { IDataAdapter, FetchParams } from './types';

/**
 * US States and DC (51 total regions)
 */
const US_STATES = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL',
    'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME',
    'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH',
    'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI',
    'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

/**
 * 6 tracked pathogens
 */
const PATHOGENS = [
    'COVID-19',
    'Influenza A',
    'Influenza B',
    'RSV',
    'Norovirus',
    'Adenovirus'
];

/**
 * Mock adapter that generates realistic weekly time series data
 */
export class MockAdapter implements IDataAdapter {
    private data: PathogenData[] = [];

    constructor() {
        this.generateData();
    }

    /**
     * Generate 12 weeks of activity index data for all pathogen-region combinations
     */
    private generateData(): void {
        const now = new Date();
        const data: PathogenData[] = [];

        // Generate data for last 12 weeks
        for (let weekOffset = 11; weekOffset >= 0; weekOffset--) {
            const date = new Date(now);
            date.setDate(date.getDate() - (weekOffset * 7));
            const dateString = date.toISOString().split('T')[0];

            // For each pathogen
            PATHOGENS.forEach((pathogen) => {
                // For each US state
                US_STATES.forEach((state) => {
                    const region = `US-${state}`;

                    // Generate activity index (0-100) with seasonal and regional patterns
                    const activityIndex = this.generateActivityIndex(
                        pathogen,
                        state,
                        weekOffset,
                        now.getMonth()
                    );

                    data.push({
                        source: 'CDC',
                        pathogen,
                        region,
                        date: dateString,
                        metric: 'activity_index',
                        value: activityIndex,
                        unit: 'index',
                        quality_flag: this.getQualityFlag(activityIndex)
                    });
                });
            });
        }

        this.data = data;
    }

    /**
     * Generate realistic activity index with patterns
     */
    private generateActivityIndex(
        pathogen: string,
        state: string,
        weekOffset: number,
        currentMonth: number
    ): number {
        // Seed based on pathogen and state for consistency
        const seed = this.hashCode(`${pathogen}-${state}`);

        // Base activity level varies by pathogen
        const baseActivity = {
            'COVID-19': 25,
            'Influenza A': 35,
            'Influenza B': 20,
            'RSV': 30,
            'Norovirus': 15,
            'Adenovirus': 10
        }[pathogen] || 20;

        // Seasonal multiplier (winter months have higher activity)
        const seasonalMultiplier = this.getSeasonalMultiplier(currentMonth, pathogen);

        // Regional variation (some states naturally higher)
        const regionalVariation = ((seed % 30) - 15) / 100; // -15% to +15%

        // Time trend (more recent = slight increase for some, decrease for others)
        const trendDirection = (seed % 2) === 0 ? 1 : -1;
        const trend = trendDirection * (11 - weekOffset) * 0.5; // Max ±5.5

        // Random weekly variation
        const weeklyNoise = this.seededRandom(seed + weekOffset) * 10 - 5; // -5 to +5

        // Calculate final value
        let value = baseActivity * seasonalMultiplier * (1 + regionalVariation) + trend + weeklyNoise;

        // Clamp to 0-100
        value = Math.max(0, Math.min(100, value));

        // Round to 1 decimal place
        return Math.round(value * 10) / 10;
    }

    /**
     * Get seasonal multiplier based on month and pathogen
     */
    private getSeasonalMultiplier(month: number, pathogen: string): number {
        // Winter months (Nov-Mar): higher for respiratory viruses
        const isWinter = month >= 10 || month <= 2;

        if (pathogen === 'Influenza A' || pathogen === 'Influenza B' || pathogen === 'RSV') {
            return isWinter ? 1.5 : 0.7;
        }

        if (pathogen === 'Norovirus') {
            return isWinter ? 1.3 : 0.8;
        }

        // COVID-19 and Adenovirus less seasonal
        return isWinter ? 1.1 : 0.95;
    }

    /**
     * Determine quality flag based on activity level
     */
    private getQualityFlag(value: number): 'high' | 'medium' | 'low' {
        if (value > 70) return 'high';
        if (value > 30) return 'medium';
        return 'low';
    }

    /**
     * Simple hash function for seeding
     */
    private hashCode(str: string): number {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return Math.abs(hash);
    }

    /**
     * Seeded random number generator (0-1)
     */
    private seededRandom(seed: number): number {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    }

    /**
     * Fetch normalized data with optional filtering
     */
    async fetchNormalized(params?: FetchParams): Promise<PathogenData[]> {
        let filtered = [...this.data];

        if (params?.regions && params.regions.length > 0) {
            filtered = filtered.filter(d => params.regions!.includes(d.region));
        }

        if (params?.pathogens && params.pathogens.length > 0) {
            filtered = filtered.filter(d => params.pathogens!.includes(d.pathogen));
        }

        if (params?.metrics && params.metrics.length > 0) {
            filtered = filtered.filter(d => params.metrics!.includes(d.metric));
        }

        if (params?.sources && params.sources.length > 0) {
            filtered = filtered.filter(d => params.sources!.includes(d.source));
        }

        if (params?.startDate) {
            filtered = filtered.filter(d => d.date >= params.startDate!);
        }

        if (params?.endDate) {
            filtered = filtered.filter(d => d.date <= params.endDate!);
        }

        return filtered;
    }

    /**
     * Get adapter metadata
     */
    getMetadata() {
        return {
            name: 'MockAdapter',
            version: '1.0.0',
            description: 'Generates 12 weeks of activity index data for 6 pathogens across 51 US regions'
        };
    }
}

// Export singleton instance
export const mockAdapter = new MockAdapter();
