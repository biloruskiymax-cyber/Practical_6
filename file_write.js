const http = require('http');
const fs = require('fs');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/data') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      fs.writeFileSync('data.json', body);

      res.statusCode = 200;
      res.end('Saved');
    });

  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(PORT);