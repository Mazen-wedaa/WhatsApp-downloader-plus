const fp = require('fastify-plugin');
const rateLimit = require('@fastify/rate-limit');
const Redis = require('ioredis');

async function rateLimitPlugin(fastify, options) {
    const redis = new Redis({
        host: 'redis',
        port: 6379,
        password: process.env.REDIS_PASSWORD || undefined,
    });

    fastify.register(rateLimit, {
        max: 100, // Max requests per windowMs
        timeWindow: '1 minute', // Time window
        redis: redis,
        keyGenerator: (request) => {
            // Use sender JID if available, otherwise IP
            return request.body?.sender || request.ip;
        },
        // Customize the response when rate limit is exceeded
        errorResponseBuilder: (request, context) => {
            return { code: 429, message: 'Too many requests', date: new Date(), expires_in: context.after };
        },
    });
}

module.exports = fp(rateLimitPlugin);


