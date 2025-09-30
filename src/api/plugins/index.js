const rateLimitPlugin = require("./rateLimit");

async function setupPlugins(fastify) {
    await fastify.register(rateLimitPlugin);
}

module.exports = { setupPlugins };


