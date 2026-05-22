const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(`
    <h1>🚀 Jenkins + GitHub Deploy!</h1>
    <p>Build successful hai bhai!</p>
  `);
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
