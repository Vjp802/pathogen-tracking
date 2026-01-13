import { z } from 'zod';

// Zod schema for runtime validation
export const PathogenDataSchema = z.object({
  source: z.string().min(1),
  pathogen: z.string().min(1),
  region: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // YYYY-MM-DD format
  metric: z.string().min(1),
  value: z.number().finite(),
  unit: z.string().min(1),
  quality_flag: z.enum(['high', 'medium', 'low'])
});

// Normalized data model for pathogen tracking
export interface PathogenData {
  source: string;        // e.g., "CDC", "WHO", "ECDC"
  pathogen: string;      // e.g., "COVID-19", "Influenza", "RSV"
  region: string;        // e.g., "US-CA", "EU-IT", "GLOBAL"
  date: string;          // ISO 8601 format
  metric: string;        // e.g., "cases", "deaths", "hospitalizations"
  value: number;         // Numeric value
  unit: string;          // e.g., "count", "per100k", "percentage"
  quality_flag: 'high' | 'medium' | 'low';
}

// Filter configuration
export interface DataFilters {
  regions?: string[];
  pathogens?: string[];
  metrics?: string[];
  startDate?: string;
  endDate?: string;
  sources?: string[];
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  cached?: boolean;
  timestamp?: string;
}

// Aggregated metrics for dashboard
export interface AggregatedMetric {
  pathogen: string;
  region: string;
  metric: string;
  current: number;
  previous: number;
  trend: 'up' | 'down' | 'stable';
  percentChange: number;
  sparklineData: number[];
}

// Alert types
export interface Alert {
  id: string;
  pathogen: string;
  region: string;
  severity: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  metric: string;
  value: number;
}

// CSV export configuration
export interface CsvExportConfig {
  data: PathogenData[];
  filename: string;
  includeHeaders: boolean;
}

// Validation result
export interface ValidationResult {
  valid: PathogenData[];
  invalid: Array<{ data: unknown; error: string }>;
  stats: {
    total: number;
    valid: number;
    invalid: number;
  };
}

// Trending metric for Top Rising/Falling sections
export interface TrendingMetric {
  pathogen: string;
  region: string;
  metric: string;
  current: number;
  previous: number;
  delta: number;
  percentChange: number;
  trend: 'up' | 'down' | 'stable';
}

// Validation helper
export function validatePathogenData(data: unknown[]): ValidationResult {
  const valid: PathogenData[] = [];
  const invalid: Array<{ data: unknown; error: string }> = [];

  data.forEach((item) => {
    const result = PathogenDataSchema.safeParse(item);
    if (result.success) {
      valid.push(result.data);
    } else {
      const errorMessages = result.error.issues.map(e => `${e.path.join('.')}: ${e.message}`).join(', ');
      invalid.push({
        data: item,
        error: errorMessages
      });
      console.warn('Invalid data row dropped:', {
        data: item,
        errors: result.error.issues
      });
    }
  });

  return {
    valid,
    invalid,
    stats: {
      total: data.length,
      valid: valid.length,
      invalid: invalid.length
    }
  };
}
