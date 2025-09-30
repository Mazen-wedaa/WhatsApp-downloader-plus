const { config } = require("../../../config");
const Redis = require("ioredis");

const redis = new Redis({ host: "redis", port: 6379 });

async function jobsRoutes(fastify) {
    fastify.post("/jobs", async (request, reply) => {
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


