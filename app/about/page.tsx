import React from 'react';
import { Card } from '@/components/Card';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-8">
                    About Pathogen Tracker
                </h1>

                {/* Medical Disclaimer - Prominent */}
                <Card className="mb-8 border-2 border-yellow-500 dark:border-yellow-600 bg-yellow-50 dark:bg-yellow-900/10">
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <svg
                                className="w-8 h-8 text-yellow-600 dark:text-yellow-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round" strokeWidth={2}
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-yellow-900 dark:text-yellow-200 mb-2">
                                Medical Disclaimer
                            </h2>
                            <div className="text-sm text-yellow-800 dark:text-yellow-300 space-y-2">
                                <p>
                                    <strong>IMPORTANT: This information is for informational purposes only and is NOT medical advice.</strong>
                                </p>
                                <p>
                                    This dashboard provides aggregated pathogen surveillance data from various public health sources.
                                    It is designed for research, educational, and informational purposes only. This system is NOT
                                    intended to diagnose, treat, cure, or prevent any disease or medical condition.
                                </p>
                                <p>
                                    Do not use this dashboard as a substitute for professional medical advice, diagnosis, or treatment.
                                    Always consult with your healthcare provider regarding any medical questions or conditions. Never
                                    disregard professional medical advice or delay seeking it because of information displayed on this platform.
                                </p>
                                <p>
                                    The data presented may be incomplete, delayed, or contain inaccuracies. Public health decisions
                                    should be made in consultation with qualified healthcare professionals and official public health authorities.
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Project Information */}
                <Card title="Project Overview" className="mb-6">
                    <div className="prose prose-zinc dark:prose-invert max-w-none">
                        <p className="text-zinc-700 dark:text-zinc-300">
                            The Pathogen Tracking Dashboard is a real-time surveillance and monitoring system designed to
                            aggregate and visualize pathogen data from multiple authoritative sources including the CDC, WHO,
                            and ECDC.
                        </p>
                        <p className="text-zinc-700 dark:text-zinc-300 mt-4">
                            Our mission is to provide transparent, accessible, and timely information about pathogen trends
                            across different regions to support public health awareness and research.
                        </p>
                    </div>
                </Card>

                {/* Data Sources */}
                <Card title="Data Sources" className="mb-6">
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                            <div>
                                <div className="font-medium text-zinc-900 dark:text-zinc-100">
                                    Centers for Disease Control and Prevention (CDC)
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                    United States public health data and disease surveillance
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                            <div>
                                <div className="font-medium text-zinc-900 dark:text-zinc-100">
                                    World Health Organization (WHO)
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                    Global health monitoring and international disease tracking
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                            <div>
                                <div className="font-medium text-zinc-900 dark:text-zinc-100">
                                    European Centre for Disease Prevention and Control (ECDC)
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                    European public health intelligence and disease surveillance
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Features */}
                <Card title="Features" className="mb-6">
                    <ul className="space-y-3 text-zinc-700 dark:text-zinc-300">
                        <li className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Real-time data ingestion from multiple authoritative sources
                        </li>
                        <li className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Interactive visualizations with sparklines and trend indicators
                        </li>
                        <li className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Advanced filtering by region, pathogen, date range, and metric
                        </li>
                        <li className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            CSV export functionality for data analysis
                        </li>
                        <li className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            6-hour caching for optimal performance
                        </li>
                        <li className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Responsive design for desktop and mobile devices
                        </li>
                    </ul>
                </Card>

                {/* Contact/Support */}
                <Card title="Support">
                    <p className="text-zinc-700 dark:text-zinc-300">
                        For questions, bug reports, or feature requests, please contact your system administrator
                        or refer to the project documentation.
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-4">
                        Version 1.0.0 • Built with Next.js 16 and React 19
                    </p>
                </Card>
            </div>
        </div>
    );
}
