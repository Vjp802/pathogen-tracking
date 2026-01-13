interface CacheEntry<T> {
    data: T;
    timestamp: number;
    expiresAt: number;
}

class Cache {
    private store: Map<string, CacheEntry<any>>;
    private ttl: number; // Time to live in milliseconds

    constructor(ttlHours: number = 6) {
        this.store = new Map();
        this.ttl = ttlHours * 60 * 60 * 1000; // Convert hours to milliseconds
    }

    /**
     * Generate cache key from request parameters
     */
    private generateKey(params: Record<string, any>): string {
        return JSON.stringify(params);
    }

    /**
     * Set cache entry
     */
    set<T>(key: string | Record<string, any>, data: T): void {
        const cacheKey = typeof key === 'string' ? key : this.generateKey(key);
        const now = Date.now();

        this.store.set(cacheKey, {
            data,
            timestamp: now,
            expiresAt: now + this.ttl
        });
    }

    /**
     * Get cache entry if valid
     */
    get<T>(key: string | Record<string, any>): T | null {
        const cacheKey = typeof key === 'string' ? key : this.generateKey(key);
        const entry = this.store.get(cacheKey);

        if (!entry) return null;

        const now = Date.now();

        // Check if expired
        if (now > entry.expiresAt) {
            this.store.delete(cacheKey);
            return null;
        }

        return entry.data as T;
    }

    /**
     * Check if key exists and is valid
     */
    has(key: string | Record<string, any>): boolean {
        return this.get(key) !== null;
    }

    /**
     * Clear expired entries
     */
    clearExpired(): void {
        const now = Date.now();

        for (const [key, entry] of this.store.entries()) {
            if (now > entry.expiresAt) {
                this.store.delete(key);
            }
        }
    }

    /**
     * Clear all cache
     */
    clear(): void {
        this.store.clear();
    }

    /**
     * Get cache size
     */
    size(): number {
        return this.store.size;
    }

    /**
     * Get cache statistics
     */
    stats(): {
        size: number;
        entries: Array<{ key: string; timestamp: number; expiresAt: number }>;
    } {
        const entries = Array.from(this.store.entries()).map(([key, entry]) => ({
            key,
            timestamp: entry.timestamp,
            expiresAt: entry.expiresAt
        }));

        return {
            size: this.store.size,
            entries
        };
    }
}

// Singleton cache instance with 6-hour TTL
export const cache = new Cache(6);

// Auto-cleanup every hour
if (typeof setInterval !== 'undefined') {
    setInterval(() => {
        cache.clearExpired();
    }, 60 * 60 * 1000);
}
