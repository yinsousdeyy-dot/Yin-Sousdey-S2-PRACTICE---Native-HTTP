// server.js - Bonus Challenge Version
const http = require('http');
const fs = require('fs');

const submissionsFile = 'submissions.json';

// Initialize JSON file if it doesn't exist
if (!fs.existsSync(submissionsFile)) {
    fs.writeFileSync(submissionsFile, JSON.stringify([], null, 2));
}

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
                <head>
                    <title>Contact Us</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 40px; }
                        .error { color: red; }
                        .success { color: green; }
                        input { padding: 8px; margin: 10px 0; }
                        button { padding: 8px 16px; background: blue; color: white; border: none; cursor: pointer; }
                        button:hover { background: darkblue; }
                    </style>
                </head>
                <body>
                    <h1>Contact Form</h1>
                    <form method="POST" action="/contact" id="contactForm">
                        <div>
                            <input type="text" name="name" placeholder="Your name" required />
                        </div>
                        <div>
                            <input type="email" name="email" placeholder="Your email" />
                        </div>
                        <button type="submit">Submit</button>
                    </form>
                    <div id="message"></div>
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
            const parsedBody = new URLSearchParams(body);
            const name = parsedBody.get('name');
            const email = parsedBody.get('email') || 'No email provided';
            
            // Bonus 1: Validate that name field is not empty
            if (!name || name.trim() === '') {
                console.log('Validation failed: Name is required');
                res.writeHead(400, { 'Content-Type': 'text/html' });
                res.end(`
                    <html>
                        <head><title>Error</title></head>
                        <body>
                            <h1 style="color: red;">Error</h1>
                            <p>Name is required. Please go back and try again.</p>
                            <a href="/contact">Back to form</a>
                        </body>
                    </html>
                `);
                return;
            }
            
            console.log(`Name received: ${name}`);
            console.log(`Email received: ${email}`);
            
            // Bonus 3: Save submissions in JSON format
            const submission = {
                id: Date.now(),
                name: name,
                email: email,
                timestamp: new Date().toISOString()
            };
            
            fs.readFile(submissionsFile, 'utf8', (readErr, data) => {
                if (readErr) {
                    console.error('Error reading file:', readErr);
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end('Internal Server Error');
                    return;
                }
                
                let submissions = [];
                try {
                    submissions = JSON.parse(data);
                } catch (parseErr) {
                    submissions = [];
                }
                
                submissions.push(submission);
                
                fs.writeFile(submissionsFile, JSON.stringify(submissions, null, 2), (writeErr) => {
                    if (writeErr) {
                        console.error('Error writing to file:', writeErr);
                        res.writeHead(500, { 'Content-Type': 'text/plain' });
                        res.end('Internal Server Error');
                        return;
                    }
                    
                    console.log(`Successfully saved: ${JSON.stringify(submission)}`);
                    
                    // Bonus 2: Send back a small confirmation HTML page
                    res.writeHead(200, { 'Content-Type': 'text/html' });
                    res.end(`
                        <html>
                            <head><title>Submission Received</title></head>
                            <body style="font-family: Arial, sans-serif; margin: 40px; text-align: center;">
                                <div style="background: #e8f5e9; padding: 20px; border-radius: 8px;">
                                    <h1 style="color: #2e7d32;">✓ Thank You!</h1>
                                    <p>Dear <strong>${name}</strong>,</p>
                                    <p>Your submission has been received successfully.</p>
                                    <p>We will contact you at <strong>${email}</strong> if needed.</p>
                                    <hr />
                                    <p><small>Submitted on: ${new Date().toLocaleString()}</small></p>
                                    <a href="/contact" style="display: inline-block; margin-top: 20px; padding: 10px 20px; background: blue; color: white; text-decoration: none; border-radius: 4px;">Submit Another</a>
                                </div>
                            </body>
                        </html>
                    `);
                });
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
    console.log('Try these URLs:');
    console.log('  - http://localhost:3000/');
    console.log('  - http://localhost:3000/contact');
});