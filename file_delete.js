const http = require('http');
const fs = require('fs');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'DELETE' && req.url === '/data') {
    try {
      fs.unlinkSync('data.json');

      res.statusCode = 200;
      res.end('Deleted');
    } catch (e) {
      res.statusCode = 500;
      res.end();
    }

  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(PORT);