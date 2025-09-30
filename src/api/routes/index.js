const jobsRoutes = require("./jobs");

function setupRoutes(fastify) {
    fastify.register(jobsRoutes);
}

module.exports = { setupRoutes };


