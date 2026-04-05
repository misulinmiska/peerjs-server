const { PeerServer } = require('peer');

const port = process.env.PORT || 9000;

const peerServer = PeerServer({
    port: port,
    path: '/',
    allow_discovery: true,
    proxied: true
});

console.log(`PeerJS сервер запущен на порту ${port}`);
