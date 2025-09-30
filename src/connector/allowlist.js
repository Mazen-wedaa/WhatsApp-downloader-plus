const { config } = require("../../config");

function allowlistMiddleware(senderJid) {
    return config.whatsapp.allowlist.includes(senderJid);
}

module.exports = { allowlistMiddleware };


