'use client';

import React from 'react';
import { Card } from '@/components/Card';

export default function AlertsPage() {
    // Mock alerts for demonstration
    const alerts = [
        {
            id: '1',
            pathogen: 'Influenza A',
            region: 'US-CA',
            severity: 'warning' as const,
            message: 'Cases decreased by 6.8% in the last 24 hours',
            timestamp: '2026-01-09T10:00:00Z',
            metric: 'cases',
            value: 2340
        },
        {
            id: '2',
            pathogen: 'COVID-19',
            region: 'US-CA',
            severity: 'info' as const,
            message: 'Stable trend observed over the past week',
            timestamp: '2026-01-09T09:30:00Z',
            metric: 'cases',
            value: 1250
        },
        {
            id: '3',
            pathogen: 'RSV',
            region: 'US-CA',
            severity: 'info' as const,
            message: 'Hospitalizations decreased by 4.6% compared to previous day',
            timestamp: '2026-01-09T08:00:00Z',
            metric: 'hospitalizations',
            value: 145
        }
    ];

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'critical':
                return 'border-red-500 bg-red-50 dark:bg-red-900/10';
            case 'warning':
                return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10';
            case 'info':
                return 'border-blue-500 bg-blue-50 dark:bg-blue-900/10';
            default:
                return 'border-zinc-300 bg-white dark:bg-zinc-900';
        }
    };

    const getSeverityIcon = (severity: string) => {
        switch (severity) {
            case 'critical':
                return (
                    <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                );
            case 'warning':
                return (
                    <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                );
            case 'info':
                return (
                    <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                        Alerts & Notifications
                    </h1>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        Significant changes and anomalies in pathogen surveillance
                    </p>
                </div>

                {/* Alert Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card>
                        <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                            Critical Alerts
                        </div>
                        <div className="text-3xl font-bold text-red-600 dark:text-red-400">
                            0
                        </div>
                    </Card>

                    <Card>
                        <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                            Warnings
                        </div>
                        <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                            1
                        </div>
                    </Card>

                    <Card>
                        <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                            Informational
                        </div>
                        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                            2
                        </div>
                    </Card>
                </div>

                {/* Alerts List */}
                <div className="space-y-4">
                    {alerts.map((alert) => (
                        <div
                            key={alert.id}
                            className={`border-l-4 rounded-lg p-6 ${getSeverityColor(alert.severity)}`}
                        >
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0">
                                    {getSeverityIcon(alert.severity)}
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
                                                {alert.pathogen} - {alert.region}
                                            </h3>
                                            <span className={`inline-flex px-2 py-1 rounded text-xs font-medium ${(alert.severity as 'critical' | 'warning' | 'info') === 'critical' ? 'bg-red-200 text-red-900 dark:bg-red-900/30 dark:text-red-200' :
                                                    alert.severity === 'warning' ? 'bg-yellow-200 text-yellow-900 dark:bg-yellow-900/30 dark:text-yellow-200' :
                                                        'bg-blue-200 text-blue-900 dark:bg-blue-900/30 dark:text-blue-200'
                                                }`}>
                                                {alert.severity.toUpperCase()}
                                            </span>
                                        </div>

                                        <div className="text-sm text-zinc-500 dark:text-zinc-400">
                                            {new Date(alert.timestamp).toLocaleString()}
                                        </div>
                                    </div>

                                    <p className="text-zinc-700 dark:text-zinc-300 mb-3">
                                        {alert.message}
                                    </p>

                                    <div className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                                        <span>Metric: <strong>{alert.metric}</strong></span>
                                        <span>•</span>
                                        <span>Current value: <strong>{alert.value.toLocaleString()}</strong></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* No Alerts State */}
                {alerts.length === 0 && (
                    <Card>
                        <div className="text-center py-12">
                            <svg className="w-16 h-16 text-zinc-400 dark:text-zinc-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p className="text-zinc-600 dark:text-zinc-400">
                                No active alerts at this time
                            </p>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
}
