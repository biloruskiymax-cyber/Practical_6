const http = require('http');
const fs = require('fs');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/data') {
    try {
      const file = fs.readFileSync('data.json', 'utf8');
      const data = JSON.parse(file);

      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(data));
    } catch (err) {
      res.statusCode = 500;
      res.end('Error');
    }
  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(PORT);