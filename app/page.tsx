'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/Card';
import { Sparkline } from '@/components/Sparkline';
import { TrendArrow } from '@/components/TrendArrow';
import { ExportButton } from '@/components/ExportButton';
import { LoadingState, SkeletonCard } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { Timestamp } from '@/components/Timestamp';
import { PathogenData, AggregatedMetric, TrendingMetric } from '@/lib/types';
import { formatNumber, formatDate, calculateTopTrending } from '@/lib/dataUtils';

export default function Home() {
  const [data, setData] = useState<PathogenData[]>([]);
  const [aggregated, setAggregated] = useState<AggregatedMetric[]>([]);
  const [trending, setTrending] = useState<{ rising: TrendingMetric[]; falling: TrendingMetric[] }>({ rising: [], falling: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | undefined>();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch raw data
      const dataRes = await fetch('/api/data');
      const dataJson = await dataRes.json();

      if (!dataJson.success) {
        throw new Error(dataJson.error || 'Failed to fetch data');
      }

      setData(dataJson.data);

      // Set last updated timestamp
      if (dataJson.timestamp) {
        setLastUpdated(dataJson.timestamp);
      }

      // Fetch aggregated metrics
      const aggRes = await fetch('/api/data?aggregate=true');
      const aggJson = await aggRes.json();

      if (aggJson.success) {
        setAggregated(aggJson.data);
      }

      // Calculate trending metrics
      const trendingMetrics = calculateTopTrending(dataJson.data, 5);
      setTrending(trendingMetrics);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
            Pathogen Tracking Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <p className="text-zinc-600 dark:text-zinc-400">
              Real-time surveillance and monitoring
            </p>
            <Timestamp timestamp={lastUpdated} />
          </div>
        </div>

        {/* Actions */}
        <div className="mb-6 flex justify-end">
          <ExportButton data={data} filename="pathogen-dashboard-export.csv" />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <ErrorState message={error} retry={fetchData} />
        )}

        {/* Dashboard Content */}
        {!loading && !error && (
          <>
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Total Records
                </div>
                <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                  {formatNumber(data.length)}
                </div>
              </Card>

              <Card>
                <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Active Pathogens
                </div>
                <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                  {new Set(data.map(d => d.pathogen)).size}
                </div>
              </Card>

              <Card>
                <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Monitored Regions
                </div>
                <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                  {new Set(data.map(d => d.region)).size}
                </div>
              </Card>
            </div>

            {/* Top Rising & Falling */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Top Rising */}
              <Card title="🔺 Top Rising">
                <div className="space-y-3">
                  {trending.rising.length === 0 ? (
                    <div className="text-center py-6 text-zinc-500 dark:text-zinc-400 text-sm">
                      No rising trends detected
                    </div>
                  ) : (
                    trending.rising.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-100 dark:border-red-900/30"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-zinc-900 dark:text-zinc-100">
                            {item.pathogen}
                          </div>
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">
                            {item.region} • {item.metric}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-red-600 dark:text-red-400">
                            +{formatNumber(Math.round(item.delta * 10) / 10)}
                          </div>
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">
                            {item.previous.toFixed(1)} → {item.current.toFixed(1)}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>

              {/* Top Falling */}
              <Card title="🔻 Top Falling">
                <div className="space-y-3">
                  {trending.falling.length === 0 ? (
                    <div className="text-center py-6 text-zinc-500 dark:text-zinc-400 text-sm">
                      No falling trends detected
                    </div>
                  ) : (
                    trending.falling.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-100 dark:border-green-900/30"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-zinc-900 dark:text-zinc-100">
                            {item.pathogen}
                          </div>
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">
                            {item.region} • {item.metric}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600 dark:text-green-400">
                            {formatNumber(Math.round(item.delta * 10) / 10)}
                          </div>
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">
                            {item.previous.toFixed(1)} → {item.current.toFixed(1)}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            </div>

            {/* Pathogen Metrics */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Pathogen Metrics
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {aggregated.length === 0 ? (
                  <div className="col-span-full text-center py-12 text-zinc-500 dark:text-zinc-400">
                    No metrics available
                  </div>
                ) : (
                  aggregated.map((metric, index) => (
                    <Card
                      key={index}
                      title={metric.pathogen}
                      badge={metric.region}
                      badgeColor="blue"
                    >
                      <div className="space-y-4">
                        <div className="flex items-end justify-between">
                          <div>
                            <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
                              {metric.metric}
                            </div>
                            <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                              {formatNumber(metric.current)}
                            </div>
                          </div>
                          <TrendArrow
                            trend={metric.trend}
                            value={metric.percentChange}
                          />
                        </div>

                        {metric.sparklineData && metric.sparklineData.length > 0 && (
                          <div className="pt-2">
                            <Sparkline
                              data={metric.sparklineData}
                              width={200}
                              height={40}
                              color={
                                metric.trend === 'up' ? '#dc2626' :
                                  metric.trend === 'down' ? '#16a34a' :
                                    '#6b7280'
                              }
                            />
                          </div>
                        )}

                        <div className="text-xs text-zinc-500 dark:text-zinc-400">
                          Previous: {formatNumber(metric.previous)}
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </div>

            {/* Recent Data */}
            <Card title="Recent Reports">
              <div className="overflow-x-auto">
                <table className="w-full table-compact">
                  <thead className="border-b border-zinc-200 dark:border-zinc-800">
                    <tr className="text-left">
                      <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Date</th>
                      <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Pathogen</th>
                      <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Region</th>
                      <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Metric</th>
                      <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Value</th>
                      <th className="pb-3 font-medium text-zinc-600 dark:text-zinc-400">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.slice(0, 10).map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-zinc-100 dark:border-zinc-900 last:border-0"
                      >
                        <td className="py-3 text-zinc-900 dark:text-zinc-100">
                          {formatDate(item.date)}
                        </td>
                        <td className="py-3 text-zinc-900 dark:text-zinc-100">{item.pathogen}</td>
                        <td className="py-3 text-zinc-900 dark:text-zinc-100">{item.region}</td>
                        <td className="py-3 text-zinc-900 dark:text-zinc-100">{item.metric}</td>
                        <td className="py-3 text-zinc-900 dark:text-zinc-100">
                          {formatNumber(item.value)} {item.unit}
                        </td>
                        <td className="py-3">
                          <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                            {item.source}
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
