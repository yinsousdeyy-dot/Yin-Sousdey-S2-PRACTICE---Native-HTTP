// server.js
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    if (url === '/' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('Welcome to the Home Page');
    }

    if (url === '/contact' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <html>
                <head><title>Contact Us</title></head>
                <body>
                    <h1>Contact Form</h1>
                    <form method="POST" action="/contact">
                        <input type="text" name="name" placeholder="Your name" />
                        <button type="submit">Submit</button>
                    </form>
                </body>
            </html>
        `);
        return;
    }

    if (url === '/contact' && method === 'POST') {
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });
    
        req.on('end', () => {
            // Parse the form data
            const parsedBody = new URLSearchParams(body);
            const name = parsedBody.get('name');
            
            console.log(`Name received: ${name}`);
            
            // Save name to text file
            fs.appendFile('submissions.txt', `${name}\n`, (err) => {
                if (err) {
                    console.error('Error writing to file:', err);
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end('Internal Server Error');
                    return;
                }
                
                console.log(`Successfully saved: ${name}`);
                
                // Send success response to client
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(`
                    <html>
                        <head><title>Submission Received</title></head>
                        <body>
                            <h1>Thank you, ${name}!</h1>
                            <p>Your submission has been received.</p>
                            <a href="/contact">Go back to form</a>
                        </body>
                    </html>
                `);
            });
        });

        req.on('error', (err) => {
            console.error('Request error:', err);
            res.writeHead(400, { 'Content-Type': 'text/plain' });
            res.end('Bad Request');
        });
        
        return;
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found');
    }
});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});