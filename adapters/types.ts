import { PathogenData } from '@/lib/types';

/**
 * Parameters for fetching normalized data
 */
export interface FetchParams {
    regions?: string[];
    pathogens?: string[];
    metrics?: string[];
    sources?: string[];
    startDate?: string;
    endDate?: string;
}

/**
 * Adapter interface for data sources
 * All adapters must implement this interface to provide normalized data
 */
export interface IDataAdapter {
    /**
     * Fetch normalized pathogen data
     * @param params - Optional filtering parameters
     * @returns Promise resolving to array of normalized PathogenData rows
     */
    fetchNormalized(params?: FetchParams): Promise<PathogenData[]>;

    /**
     * Optional: Get adapter metadata
     */
    getMetadata?(): {
        name: string;
        version: string;
        description: string;
    };
}

/**
 * Normalized row type (alias for PathogenData)
 */
export type NormalizedRow = PathogenData;
