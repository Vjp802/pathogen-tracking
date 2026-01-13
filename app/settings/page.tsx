import React from 'react';
import { Card } from '@/components/Card';

export default function SettingsPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                        Settings
                    </h1>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        Configure your dashboard preferences
                    </p>
                </div>

                {/* Display Settings */}
                <Card title="Display Preferences" className="mb-6">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between py-3 border-b border-zinc-200 dark:border-zinc-800 last:border-0">
                            <div>
                                <div className="font-medium text-zinc-900 dark:text-zinc-100">
                                    Theme
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                    Choose your preferred color scheme
                                </p>
                            </div>
                            <select className="px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>System Default</option>
                                <option>Light</option>
                                <option>Dark</option>
                            </select>
                        </div>

                        <div className="flex items-center justify-between py-3 border-b border-zinc-200 dark:border-zinc-800 last:border-0">
                            <div>
                                <div className="font-medium text-zinc-900 dark:text-zinc-100">
                                    Date Format
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                    How dates are displayed
                                </p>
                            </div>
                            <select className="px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>MM/DD/YYYY</option>
                                <option>DD/MM/YYYY</option>
                                <option>YYYY-MM-DD</option>
                            </select>
                        </div>

                        <div className="flex items-center justify-between py-3">
                            <div>
                                <div className="font-medium text-zinc-900 dark:text-zinc-100">
                                    Time Zone
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                    Your local time zone
                                </p>
                            </div>
                            <select className="px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>UTC</option>
                                <option>America/New_York</option>
                                <option>America/Chicago</option>
                                <option>America/Denver</option>
                                <option>America/Los_Angeles</option>
                                <option>Europe/London</option>
                                <option>Europe/Paris</option>
                                <option>Asia/Tokyo</option>
                            </select>
                        </div>
                    </div>
                </Card>

                {/* Alert Settings */}
                <Card title="Alert Thresholds" className="mb-6">
                    <div className="space-y-4">
                        <div className="py-3 border-b border-zinc-200 dark:border-zinc-800 last:border-0">
                            <div className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">
                                Critical Threshold
                            </div>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                                Percentage change to trigger critical alert
                            </p>
                            <div className="flex items-center gap-3">
                                <input
                                    type="number"
                                    defaultValue="50"
                                    className="px-3 py-2 w-24 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">%</span>
                            </div>
                        </div>

                        <div className="py-3 border-b border-zinc-200 dark:border-zinc-800 last:border-0">
                            <div className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">
                                Warning Threshold
                            </div>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                                Percentage change to trigger warning
                            </p>
                            <div className="flex items-center gap-3">
                                <input
                                    type="number"
                                    defaultValue="25"
                                    className="px-3 py-2 w-24 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">%</span>
                            </div>
                        </div>

                        <div className="py-3">
                            <div className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">
                                Stability Threshold
                            </div>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                                Percentage change considered stable
                            </p>
                            <div className="flex items-center gap-3">
                                <input
                                    type="number"
                                    defaultValue="5"
                                    className="px-3 py-2 w-24 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">%</span>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Data Settings */}
                <Card title="Data Preferences" className="mb-6">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between py-3 border-b border-zinc-200 dark:border-zinc-800">
                            <div>
                                <div className="font-medium text-zinc-900 dark:text-zinc-100">
                                    Auto-refresh
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                    Automatically refresh data
                                </p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-zinc-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:bg-zinc-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-blue-600"></div>
                            </label>
                        </div>

                        <div className="flex items-center justify-between py-3">
                            <div>
                                <div className="font-medium text-zinc-900 dark:text-zinc-100">
                                    Refresh Interval
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                    How often to refresh data
                                </p>
                            </div>
                            <select className="px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>5 minutes</option>
                                <option>15 minutes</option>
                                <option>30 minutes</option>
                                <option>1 hour</option>
                            </select>
                        </div>
                    </div>
                </Card>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                        Save Changes
                    </button>
                    <button className="px-4 py-2 bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors text-sm font-medium">
                        Reset to Defaults
                    </button>
                </div>
            </div>
        </div>
    );
}
