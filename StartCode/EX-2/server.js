// server.js
const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    if (url === '/' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        return res.end(`
            <html>
                <head><title>Home</title></head>
                <body>
                    <h1>Welcome to the Home Page</h1>
                    <p>This is a simple Node.js server.</p>
                </body>
            </html>
        `);
    }
    else if (url === "./contact-us" && method === "GET"){
        res.writeHead(200, {'Content-Type': "text/plain"})
        res.end("you can reach us via email...")
    }
    // =======================================================================================================================================================
    // Task 1: add custome responses for Routes by using if-else condictions
    // =======================================================================================================================================================
    else if (url === "/about" && method === "GET"){res.writeHead(200, {'Content-Type': "text/plain"}); return res.end("About us: at CADT, we love node.js")}
    else if (url === "/product" && method === "GET"){res.writeHead(200, {"Content-Type":"text/plain"}); return res.end("Buy one get one...")}
    else if (url === "/projects" && method === "GET"){res.writeHead(200, {'Content-Type':"text/plain"}); return res.end("Here are our awesome projects.")}


    // =======================================================================================================================================================
    // Task 2: using switch condiction even more orgranized.
    // =======================================================================================================================================================
    switch(url){
        case '/':
            res.writeHead(200, {"Content-Type":"text/html"});
            return res.end(`
                <html>
                    <head><title>Home</title></head>
                    <body>
                        <h1>Welcome to the Home Page</h1>
                        <p>This is a simple Node.js server.</p>
                    </body>
                </html>
            `);
            case '/about':
                res.writeHead(200, {"Content-Type":"text/plain"}); return res.end("About us: at CADT, we love node.js");
            
            case '/contact-us':
                res.writeHead(200, {"Content-Type":"text/plain"}); return res.end("You can reach us vai email");
            
            case '/products':
                res.writeHead(200, {"Content-Type":"text/plain"}); return res.end("Buy one get one…");
            
            case '/projects':
                res.writeHead(200, {"Content-Type":"text/plain"}); return res.end("Here are our awesome projects");
            default:
                res.writeHead(404, {"Content-Type":"text/plain"}); return res.end("404 Not Found");
    }

});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});


// Reflective Questions Answers:

/** Q1: What happens when you visit a URL that doesn't match any of the three defined?
 * Answer: The server returns a 404 Not Found response with status code 404 and the plain text message "404 Not Found".
 * Q2: Why do we check both the req.url and req.method?
 * Answer: Because the same URL can behave differently based on HTTP method. For example, GET /contact-us might show a form while POST /contact-us submits it. Checking both ensures proper RESTful routing.
 * Q3: What MIME type (Content-Type) do you set when returning HTML instead of plain text?
 * Answer: 'text/html' is used for HTML responses, while 'text/plain' is used for plain text responses.
 * Q4: How might this routing logic become harder to manage as routes grow?
 * Answer:
 *  - The if/else or switch statement becomes extremely long (hundreds or thousands of lines)
 *  - No easy way to group related routes (e.g., all /api/users/* routes)
 *  - Difficult to add middleware (logging, authentication, parsing)
 *  - Hard to test individual routes
 *  - Code duplication for common tasks
 * Q5: What benefits might a framework offer to simplify this logic?
 * Answer: 
 *  - Express.js: Clean routing syntax like app.get('/about', handler)
 *  - Route parameters: /users/:id instead of manual parsing
 *  - Middleware: Reusable functions for auth, logging, parsing
 *  - Modular routing: Split routes into separate files.
 *  - Better error handling: Centralized error middleware
 *  - Built-in body parsing: No need to manually buffer data.
 * 
*/


