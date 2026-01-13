import { NextRequest, NextResponse } from 'next/server';
import { ApiResponse, PathogenData, DataFilters, validatePathogenData } from '@/lib/types';
import { filterData, aggregateData } from '@/lib/dataUtils';
import { mockAdapter } from '@/adapters/mockAdapter';
import { cache } from '@/lib/cache';

/**
 * GET /api/data
 * Fetch pathogen data with optional filtering
 */
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);

        // Parse filters from query parameters
        const filters: DataFilters = {
            regions: searchParams.get('regions')?.split(',').filter(Boolean),
            pathogens: searchParams.get('pathogens')?.split(',').filter(Boolean),
            metrics: searchParams.get('metrics')?.split(',').filter(Boolean),
            sources: searchParams.get('sources')?.split(',').filter(Boolean),
            startDate: searchParams.get('startDate') || undefined,
            endDate: searchParams.get('endDate') || undefined
        };

        const aggregate = searchParams.get('aggregate') === 'true';

        // Fetch data from adapter
        const rawData = await mockAdapter.fetchNormalized({
            regions: filters.regions,
            pathogens: filters.pathogens,
            metrics: filters.metrics,
            sources: filters.sources,
            startDate: filters.startDate,
            endDate: filters.endDate
        });

        // Validate data with Zod
        const validationResult = validatePathogenData(rawData);

        // Log validation stats
        if (validationResult.stats.invalid > 0) {
            console.warn(`Validation: ${validationResult.stats.invalid} of ${validationResult.stats.total} rows dropped`);
        }

        // Use only valid data
        let data = validationResult.valid;

        // Sort by date (most recent first)
        data.sort((a, b) => b.date.localeCompare(a.date));

        // If aggregation is requested
        if (aggregate) {
            const cacheKey = { endpoint: 'data', filters, aggregate: true };

            // Check cache for aggregated data
            const cachedAggregated = cache.get<any>(cacheKey);
            if (cachedAggregated) {
                return NextResponse.json<ApiResponse<any>>({
                    success: true,
                    data: cachedAggregated,
                    cached: true,
                    timestamp: new Date().toISOString()
                });
            }

            const aggregated = aggregateData(data);
            cache.set(cacheKey, aggregated);

            return NextResponse.json<ApiResponse<any>>({
                success: true,
                data: aggregated,
                cached: false,
                timestamp: new Date().toISOString()
            });
        }

        // For non-aggregated data
        const cacheKey = { endpoint: 'data', filters, aggregate: false };

        // Check cache for raw data
        const cachedData = cache.get<PathogenData[]>(cacheKey);
        if (cachedData) {
            return NextResponse.json<ApiResponse<PathogenData[]>>({
                success: true,
                data: cachedData,
                cached: true,
                timestamp: new Date().toISOString()
            });
        }

        // Cache the result
        cache.set(cacheKey, data);

        return NextResponse.json<ApiResponse<PathogenData[]>>({
            success: true,
            data,
            cached: false,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Data fetch error:', error);
        return NextResponse.json<ApiResponse<null>>({
            success: false,
            error: 'Internal server error while fetching data'
        }, { status: 500 });
    }
}
