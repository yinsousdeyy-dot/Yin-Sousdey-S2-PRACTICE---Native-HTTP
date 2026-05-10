const http = require('http');

const server = http.createServer((req, res) => {
    // Task: Switch between 'text/plain' and 'text/html'
    res.setHeader('Content-Type', 'text/html');
    res.write('<h1>Hello!</h1><p>Is this rendered as HTML?</p>');
    res.end();
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});