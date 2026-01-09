const { config } = require("../../../config");
const Redis = require("ioredis");
const crypto = require("crypto");

const redis = new Redis({ host: "redis", port: 6379 });

async function jobsRoutes(fastify) {
    const preHandler = async (request, reply) => {
        const { authorization } = request.headers;
        if (!authorization || !authorization.startsWith("Bearer ")) {
            return reply.code(401).send({ message: "Unauthorized: Missing or invalid token" });
        }

        const token = authorization.substring(7);
        const apiToken = config.api_token;

        if (!apiToken || token.length !== apiToken.length) {
            return reply.code(401).send({ message: "Unauthorized: Invalid token" });
        }

        if (!crypto.timingSafeEqual(Buffer.from(token), Buffer.from(apiToken))) {
            return reply.code(401).send({ message: "Unauthorized: Invalid token" });
        }
    };

    fastify.post("/jobs", { preHandler }, async (request, reply) => {
        const { sender, url, prefer_zip, password } = request.body;

        // Quota Guard (simplified for now)
        // In a real scenario, you'd check against a Redis store for sender's daily quota
        // For now, just a placeholder check
        if (config.daily_quota_gb && config.daily_quota_gb <= 0) {
            return reply.code(403).send({ message: "Daily quota exceeded for this bot." });
        }

        // Estimate size (very basic placeholder)
        const estimatedSizeMB = 10; // Replace with actual estimation logic

        // Enqueue job to Redis list
        const jobData = JSON.stringify({
            sender,
            url,
            prefer_zip,
            password,
            estimatedSizeMB,
            timestamp: new Date().toISOString()
        });

        await redis.lpush("downloader_queue", jobData);

        reply.code(202).send({ message: "Job enqueued successfully!" });
    });

    // Health endpoint
    fastify.get("/health", async (request, reply) => {
        const queueLength = await redis.llen("downloader_queue");
        reply.send({ 
            status: "healthy", 
            queue_length: queueLength,
            timestamp: new Date().toISOString()
        });
    });
}


module.exports = jobsRoutes;


