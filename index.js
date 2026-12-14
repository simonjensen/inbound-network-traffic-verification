const http = require('node:http');
const requestIp = require('request-ip');

const port = process.env.PORT;
const server = http.createServer(function (req, res) {
  const ip = requestIp.getClientIp(req);
  let date = new Date();
  console.log(date.toISOString(), ip, req.method, req.url);

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    timestamp: date.toISOString(),
    clientIp: ip,
    method: req.method,
    url: req.url
  }));
});

server.listen(port, () => {
  const { address, port } = server.address();
  const host = address.includes(':') ? `[${address}]` : address;
  console.log(new Date().toISOString(), `Server started, listening on ${host}:${port}`,
    `(node ${process.version}, pid ${process.pid})`);
});

// Node runs as PID 1 in the container, which ignores SIGTERM/SIGINT unless handled
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
    server.closeAllConnections();
  });
}
