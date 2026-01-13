import { PathogenData } from './types';

// Mock data for development and testing
export const mockPathogenData: PathogenData[] = [
    // COVID-19 data - US regions
    {
        source: 'CDC',
        pathogen: 'COVID-19',
        region: 'US-CA',
        date: '2026-01-09',
        metric: 'cases',
        value: 1250,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'COVID-19',
        region: 'US-CA',
        date: '2026-01-08',
        metric: 'cases',
        value: 1180,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'COVID-19',
        region: 'US-CA',
        date: '2026-01-07',
        metric: 'cases',
        value: 1100,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'COVID-19',
        region: 'US-NY',
        date: '2026-01-09',
        metric: 'cases',
        value: 890,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'COVID-19',
        region: 'US-TX',
        date: '2026-01-09',
        metric: 'cases',
        value: 1450,
        unit: 'count',
        quality_flag: 'medium'
    },

    // South Dakota data
    {
        source: 'CDC',
        pathogen: 'COVID-19',
        region: 'US-SD',
        date: '2026-01-09',
        metric: 'cases',
        value: 245,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'COVID-19',
        region: 'US-SD',
        date: '2026-01-08',
        metric: 'cases',
        value: 280,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'COVID-19',
        region: 'US-SD',
        date: '2026-01-07',
        metric: 'cases',
        value: 310,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'Influenza A',
        region: 'US-SD',
        date: '2026-01-09',
        metric: 'cases',
        value: 420,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'Influenza A',
        region: 'US-SD',
        date: '2026-01-08',
        metric: 'cases',
        value: 450,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'RSV',
        region: 'US-SD',
        date: '2026-01-09',
        metric: 'hospitalizations',
        value: 28,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'RSV',
        region: 'US-SD',
        date: '2026-01-08',
        metric: 'hospitalizations',
        value: 32,
        unit: 'count',
        quality_flag: 'high'
    },

    // Influenza data
    {
        source: 'CDC',
        pathogen: 'Influenza A',
        region: 'US-CA',
        date: '2026-01-09',
        metric: 'cases',
        value: 2340,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'Influenza A',
        region: 'US-CA',
        date: '2026-01-08',
        metric: 'cases',
        value: 2510,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'Influenza A',
        region: 'US-NY',
        date: '2026-01-09',
        metric: 'cases',
        value: 1890,
        unit: 'count',
        quality_flag: 'high'
    },

    // RSV data
    {
        source: 'CDC',
        pathogen: 'RSV',
        region: 'US-CA',
        date: '2026-01-09',
        metric: 'hospitalizations',
        value: 145,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'RSV',
        region: 'US-CA',
        date: '2026-01-08',
        metric: 'hospitalizations',
        value: 152,
        unit: 'count',
        quality_flag: 'high'
    },

    // European data
    {
        source: 'ECDC',
        pathogen: 'COVID-19',
        region: 'EU-IT',
        date: '2026-01-09',
        metric: 'cases',
        value: 3450,
        unit: 'count',
        quality_flag: 'medium'
    },
    {
        source: 'ECDC',
        pathogen: 'COVID-19',
        region: 'EU-FR',
        date: '2026-01-09',
        metric: 'cases',
        value: 2890,
        unit: 'count',
        quality_flag: 'high'
    },

    // WHO global data
    {
        source: 'WHO',
        pathogen: 'COVID-19',
        region: 'GLOBAL',
        date: '2026-01-09',
        metric: 'cases',
        value: 125000,
        unit: 'count',
        quality_flag: 'medium'
    },
    {
        source: 'WHO',
        pathogen: 'Influenza A',
        region: 'GLOBAL',
        date: '2026-01-09',
        metric: 'cases',
        value: 450000,
        unit: 'count',
        quality_flag: 'low'
    },

    // Mortality data
    {
        source: 'CDC',
        pathogen: 'COVID-19',
        region: 'US-CA',
        date: '2026-01-09',
        metric: 'deaths',
        value: 12,
        unit: 'count',
        quality_flag: 'high'
    },
    {
        source: 'CDC',
        pathogen: 'Influenza A',
        region: 'US-CA',
        date: '2026-01-09',
        metric: 'deaths',
        value: 8,
        unit: 'count',
        quality_flag: 'high'
    }
];

// Helper to get unique values
export const getUniqueRegions = (): string[] => {
    return Array.from(new Set(mockPathogenData.map(d => d.region))).sort();
};

export const getUniquePathogens = (): string[] => {
    return Array.from(new Set(mockPathogenData.map(d => d.pathogen))).sort();
};

export const getUniqueSources = (): string[] => {
    return Array.from(new Set(mockPathogenData.map(d => d.source))).sort();
};

export const getUniqueMetrics = (): string[] => {
    return Array.from(new Set(mockPathogenData.map(d => d.metric))).sort();
};
