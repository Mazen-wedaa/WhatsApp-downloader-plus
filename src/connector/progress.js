const { config } = require("../../config");

async function sendProgressSticker(sock, jid, msgKey) {
    if (config.whatsapp.sticker_progress) {
        // This is a placeholder. In a real scenario, you'd send an actual sticker.
        // For now, sending a text message as a progress indicator.
        await sock.sendMessage(jid, { text: '⏳ Your request is being processed...' }, { quoted: msgKey });
    }
}

module.exports = { sendProgressSticker };


