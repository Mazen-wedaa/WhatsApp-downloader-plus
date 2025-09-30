const fastify = require('fastify')({ logger: true });
const { config } = require('../../config');
const { setupRoutes } = require('./routes');
const { setupPlugins } = require('./plugins');

async function buildServer() {
    // Register plugins
    await setupPlugins(fastify);

    // Register routes
    setupRoutes(fastify);

    return fastify;
}

async function startServer() {
    const server = await buildServer();
    try {
        await server.listen({ port: 3000, host: '0.0.0.0' });
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
}

if (require.main === module) {
    startServer();
}

module.exports = { buildServer, startServer };


