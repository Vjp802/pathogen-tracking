import { NextRequest, NextResponse } from 'next/server';
import { PathogenData, ApiResponse } from '@/lib/types';
import { validatePathogenData } from '@/lib/dataUtils';
import { cache } from '@/lib/cache';
import { mockPathogenData } from '@/lib/mockData';

/**
 * Data source adapters
 * In production, these would fetch from real APIs
 */
const adapters = {
    CDC: async (rawData: any): Promise<PathogenData[]> => {
        // Adapter for CDC data format
        // In production, this would normalize CDC's specific data format
        return Array.isArray(rawData) ? rawData.filter(validatePathogenData) : [];
    },

    WHO: async (rawData: any): Promise<PathogenData[]> => {
        // Adapter for WHO data format
        return Array.isArray(rawData) ? rawData.filter(validatePathogenData) : [];
    },

    ECDC: async (rawData: any): Promise<PathogenData[]> => {
        // Adapter for ECDC data format
        return Array.isArray(rawData) ? rawData.filter(validatePathogenData) : [];
    }
};

/**
 * POST /api/ingest
 * Ingest pathogen data from various sources
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { source, data } = body;

        // Validate request
        if (!source || !data) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'Missing required fields: source and data'
            }, { status: 400 });
        }

        // Check if adapter exists for source
        if (!adapters[source as keyof typeof adapters]) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: `Unknown data source: ${source}. Supported sources: ${Object.keys(adapters).join(', ')}`
            }, { status: 400 });
        }

        // Process data through adapter
        const adapter = adapters[source as keyof typeof adapters];
        const normalizedData = await adapter(data);

        if (normalizedData.length === 0) {
            return NextResponse.json<ApiResponse<null>>({
                success: false,
                error: 'No valid data found after normalization'
            }, { status: 400 });
        }

        // In production, this would save to a database
        // For now, we'll add to mock data and cache
        mockPathogenData.push(...normalizedData);

        // Cache the ingested data
        const cacheKey = `ingest-${source}-${Date.now()}`;
        cache.set(cacheKey, normalizedData);

        return NextResponse.json<ApiResponse<PathogenData[]>>({
            success: true,
            data: normalizedData,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Ingestion error:', error);
        return NextResponse.json<ApiResponse<null>>({
            success: false,
            error: 'Internal server error during data ingestion'
        }, { status: 500 });
    }
}

/**
 * GET /api/ingest
 * Get ingestion status and supported sources
 */
export async function GET() {
    return NextResponse.json<ApiResponse<{
        supportedSources: string[];
        cacheStats: any;
    }>>({
        success: true,
        data: {
            supportedSources: Object.keys(adapters),
            cacheStats: cache.stats()
        }
    });
}
