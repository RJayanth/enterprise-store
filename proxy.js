const http = require('http');
const httpProxy = require('http-proxy');

// Initialize the enterprise routing engine
const proxy = httpProxy.createProxyServer({});

// Map our internal micro-frontend target ports
const CATALOG_APP = 'http://localhost:3001';
const CHECKOUT_APP = 'http://localhost:3002';

const server = http.createServer((req, res) => {
  // 🌟 NEW: Auto-append trailing slash if someone types /checkout naked
  if (req.url === '/checkout') {
    res.writeHead(301, { 'Location': '/checkout/' });
    return res.end();
  }
  // If the request path points to checkout, proxy cleanly to Vite
  if (req.url.startsWith('/checkout')) {
    proxy.web(req, res, { target: CHECKOUT_APP });
  } else {
    // Everything else defaults to your Next.js Catalog storefront
    proxy.web(req, res, { target: CATALOG_APP });
  }
});

// Gracefully catch server restarts so the proxy script doesn't crash during development
proxy.on('error', (err, req, res) => {
  res.writeHead(500, { 'Content-Type': 'text/plain' });
  res.end('Gateway Sync Error: One of your sub-apps is offline or rebooting.');
});

const PORT = 8080;
console.log(`\x1b[32m%s\x1b[0m`, `[Gateway] Reverse proxy active at http://localhost:${PORT}`);
server.listen(PORT);