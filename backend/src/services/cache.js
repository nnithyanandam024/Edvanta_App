const Redis = require('ioredis');

// Using default local Redis, change in production
let redis;
try {
    redis = new Redis(process.env.REDIS_URL || 'redis://127.0.0.1:6379', {
        retryStrategy: (times) => {
            // Stop retrying after 2 attempts to prevent console spam
            if (times > 2) {
                return null;
            }
            return Math.min(times * 50, 2000);
        },
        maxRetriesPerRequest: 1
    });

    let errorLogged = false;
    redis.on('error', (err) => {
        if (!errorLogged) {
            console.error('Redis connection error. Caching will be skipped.', err.message);
            errorLogged = true;
        }
    });
} catch (e) {
    console.error('Failed to initialize Redis client', e);
}

const get = async (key) => {
    if (!redis || redis.status !== 'ready') return null;
    try {
        const data = await redis.get(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Redis get error', error);
        return null;
    }
};

const set = async (key, value, ttlSeconds = 600) => {
    if (!redis || redis.status !== 'ready') return false;
    try {
        await redis.set(key, JSON.stringify(value), 'EX', ttlSeconds);
        return true;
    } catch (error) {
        console.error('Redis set error', error);
        return false;
    }
};

const invalidate = async (key) => {
    if (!redis || redis.status !== 'ready') return false;
    try {
        await redis.del(key);
        return true;
    } catch (error) {
        console.error('Redis delete error', error);
        return false;
    }
};

// Middleware wrapper for automatic caching of GET routes
const cacheMiddleware = (ttlSeconds = 600) => async (req, res, next) => {
    if (req.method !== 'GET') return next();

    const key = `cache:${req.originalUrl || req.url}`;

    const cachedContent = await get(key);
    if (cachedContent) {
        // console.log(`Cache hit for ${key}`);
        return res.status(200).json(cachedContent);
    }

    // console.log(`Cache miss for ${key}`);
    // Monkey patch res.json to capture response and cache it
    const originalJson = res.json;
    res.json = function (data) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
            set(key, data, ttlSeconds);
        }
        return originalJson.call(this, data);
    };

    next();
};

module.exports = {
    get,
    set,
    invalidate,
    cacheMiddleware
};
