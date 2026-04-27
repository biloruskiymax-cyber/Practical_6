const http = require('http');
const fs = require('fs');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'PUT' && req.url === '/data') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const oldData = JSON.parse(fs.readFileSync('data.json', 'utf8'));
        const newData = JSON.parse(body);

        const updated = { ...oldData, ...newData };

        fs.writeFileSync('data.json', JSON.stringify(updated));

        res.statusCode = 200;
        res.end('Updated');
      } catch (e) {
        res.statusCode = 500;
        res.end();
      }
    });

  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(PORT);