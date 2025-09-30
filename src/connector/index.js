const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion, makeInMemoryStore, jidNormalizedUser, proto } = require('@whiskeysockets/baileys');
const { Boom } = require('@hapi/boom');
const P = require('pino');
const { allowlistMiddleware } = require('./allowlist');
const { sendProgressSticker } = require('./progress');
const { config } = require('../../config');
const axios = require('axios');

const store = makeInMemoryStore({ logger: P().child({ level: 'silent', stream: 'store' }) });

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('/data/secrets/baileys_auth');
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        version,
        logger: P({ level: 'silent' }),
        printQRInTerminal: true,
        auth: state,
        generateHighQualityLinkPreview: true,
        getMessage: async (key) => {
            if (store) {
                const msg = await store.loadMessage(key.remoteJid, key.id);
                return msg?.message || undefined;
            }
            return proto.Message.fromObject({});
        }
    });

    store.bind(sock.ev);

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;
        if (qr) {
            console.log('QR Code:', qr);
        }

        if (connection === 'close') {
            let reason = new Boom(lastDisconnect?.error)?.output?.statusCode;
            if (reason === DisconnectReason.badAuthToken) {
                console.log('Bad Auth Token, Please Delete session and Scan Again');
                startBot();
            } else if (reason === DisconnectReason.connectionClosed) {
                console.log('Connection closed, reconnecting....');
                startBot();
            } else if (reason === DisconnectReason.connectionLost) {
                console.log('Connection Lost from Server, reconnecting...');
                startBot();
            } else if (reason === DisconnectReason.connectionReplaced) {
                console.log('Connection Replaced, Another New Session Opened, Please Close Current Session First');
                startBot();
            } else if (reason === DisconnectReason.loggedOut) {
                console.log('Device Logged Out, Please Delete session and Scan Again.');
                startBot();
            } else if (reason === DisconnectReason.restartRequired) {
                console.log('Restart Required, Restarting...');
                startBot();
            } else if (reason === DisconnectReason.timedOut) {
                console.log('Connection TimedOut, Reconnecting...');
                startBot();
            } else {
                sock.end(`Unknown DisconnectReason: ${reason}|${lastDisconnect?.error}`);
            }
        }
        if (connection === 'open') {
            console.log('Bot connected!');
        }
    });

    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        if (!msg.message) return;

        const senderJid = jidNormalizedUser(msg.key.remoteJid);

        if (!allowlistMiddleware(senderJid)) {
            await sock.sendMessage(senderJid, { text: 'You are not authorized to use this bot.' });
            return;
        }

        const text = msg.message.conversation || msg.message.extendedTextMessage?.text;
        if (text) {
            console.log(`Received message from ${senderJid}: ${text}`);

            // Basic URL detection (can be improved)
            const urlMatch = text.match(/(https?:\/\/[^\s]+)/);
            if (urlMatch) {
                const url = urlMatch[1];
                await sendProgressSticker(sock, senderJid, msg.key);

                try {
                    await axios.post('http://api:3000/jobs', {
                        sender: senderJid,
                        url: url,
                        prefer_zip: false, // Default for now
                        password: null
                    });
                    await sock.sendMessage(senderJid, { text: 'Your download request has been queued!' });
                } catch (error) {
                    console.error('Error sending job to API:', error.message);
                    await sock.sendMessage(senderJid, { text: 'Failed to queue your download request. Please try again later.' });
                }
            }
        }
    });

    // Health ping (daily summary)
    if (config.whatsapp.health_ping) {
        setInterval(async () => {
            const now = new Date();
            if (now.getHours() === 0 && now.getMinutes() === 0) { // Midnight UTC
                // This is a placeholder. Actual health data would come from the worker/API.
                const healthSummary = `✅ Bot alive\nJobs: N today\nQuota left: X GB\nDisk free: Y GB\nUptime: Z`;
                // Assuming ownerJid is configured or derived
                const ownerJid = config.whatsapp.allowlist[0]; // First in allowlist as owner for now
                if (ownerJid) {
                    await sock.sendMessage(ownerJid, { text: healthSummary });
                }
            }
        }, 60 * 1000); // Check every minute
    }
}

startBot();


