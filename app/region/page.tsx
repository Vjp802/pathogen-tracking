'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/Card';
import { Sparkline } from '@/components/Sparkline';
import { TrendArrow } from '@/components/TrendArrow';
import { ExportButton } from '@/components/ExportButton';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { PathogenData, AggregatedMetric } from '@/lib/types';
import { formatNumber, formatDate } from '@/lib/dataUtils';
import { getUniqueRegions } from '@/lib/mockData';

export default function RegionPage() {
    const [data, setData] = useState<PathogenData[]>([]);
    const [aggregated, setAggregated] = useState<AggregatedMetric[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedRegion, setSelectedRegion] = useState<string>('');
    const [regions, setRegions] = useState<string[]>([]);

    useEffect(() => {
        setRegions(getUniqueRegions());
    }, []);

    useEffect(() => {
        fetchData();
    }, [selectedRegion]);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);

            const params = new URLSearchParams();
            if (selectedRegion) {
                params.set('regions', selectedRegion);
            }

            const dataRes = await fetch(`/api/data?${params}`);
            const dataJson = await dataRes.json();

            if (!dataJson.success) {
                throw new Error(dataJson.error || 'Failed to fetch data');
            }

            setData(dataJson.data);

            const aggRes = await fetch(`/api/data?${params}&aggregate=true`);
            const aggJson = await aggRes.json();

            if (aggJson.success) {
                setAggregated(aggJson.data);
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                        Regional Analysis
                    </h1>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        View pathogen data by geographic region
                    </p>
                </div>

                {/* Filters */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex items-center gap-3">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            Region:
                        </label>
                        <select
                            value={selectedRegion}
                            onChange={(e) => setSelectedRegion(e.target.value)}
                            className="px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">All Regions</option>
                            {regions.map((region) => (
                                <option key={region} value={region}>
                                    {region}
                                </option>
                            ))}
                        </select>
                    </div>

                    <ExportButton
                        data={data}
                        filename={`region-${selectedRegion || 'all'}-data.csv`}
                    />
                </div>

                {loading && <LoadingState message="Loading regional data..." />}
                {error && !loading && <ErrorState message={error} retry={fetchData} />}

                {!loading && !error && (
                    <>
                        {/* Metrics Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            {aggregated.map((metric, index) => (
                                <Card
                                    key={index}
                                    title={metric.pathogen}
                                    badge={metric.metric}
                                    badgeColor="blue"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-end justify-between">
                                            <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                                {formatNumber(metric.current)}
                                            </div>
                                            <TrendArrow trend={metric.trend} value={metric.percentChange} />
                                        </div>

                                        {metric.sparklineData && metric.sparklineData.length > 0 && (
                                            <Sparkline
                                                data={metric.sparklineData}
                                                width={200}
                                                height={40}
                                                color={metric.trend === 'up' ? '#dc2626' : metric.trend === 'down' ? '#16a34a' : '#6b7280'}
                                            />
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>

                        {/* Data Table */}
                        <Card title="Detailed Data">
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="border-b border-zinc-200 dark:border-zinc-800">
                                        <tr className="text-left">
                                            <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Date</th>
                                            <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Pathogen</th>
                                            <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Metric</th>
                                            <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Value</th>
                                            <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Quality</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map((item, index) => (
                                            <tr
                                                key={index}
                                                className="border-b border-zinc-100 dark:border-zinc-900 last:border-0"
                                            >
                                                <td className="py-3 text-zinc-900 dark:text-zinc-100">
                                                    {formatDate(item.date)}
                                                </td>
                                                <td className="py-3 text-zinc-900 dark:text-zinc-100">{item.pathogen}</td>
                                                <td className="py-3 text-zinc-900 dark:text-zinc-100">{item.metric}</td>
                                                <td className="py-3 text-zinc-900 dark:text-zinc-100">
                                                    {formatNumber(item.value)} {item.unit}
                                                </td>
                                                <td className="py-3">
                                                    <span className={`inline-flex px-2 py-1 rounded text-xs font-medium ${item.quality_flag === 'high' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300' :
                                                        item.quality_flag === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300' :
                                                            'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                                                        }`}>
                                                        {item.quality_flag}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    </>
                )}
            </div>
        </div>
    );
}
