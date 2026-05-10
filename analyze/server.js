

const http = require('http');
const server = http.createServer((req, res) => {
    res.write('Hello, World!');
    return res.end("\nOkay bud, wonderful and nice work!");
});
server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
}); 


/** Q1 - What error message do you see in the terminal 
 * when you access http://localhost:3000? What line of 
 * code causes it? :
 * 
 * There is no error in thsi code. the PDF shows this as a 
 * "bug" to identify, but actually looking at the code:
 * and the section code that caused the matter is:
 * 
 *      res.write('Hello, World!');
        return res.end("\nOkay bud, wonderful and nice work!");
 * 
 */

/** Q2 – What is the purpose of res.write() and how is it different from res.end()?
 * 
 * res.write()  :
 * Writes data to the response body. Can be called multiple times to send chunks
 * of data progressively. Does NOT signal that the response is complete.
 * 
 * res.end() :
 * Signals that the response is complete. Must be called once per request. 
 * Can optionally send final data.
 *
 * KEY different:
 * res.write() can be called multiple times; res.end() should be called only once.
 * The response is not sent to the client until res.end() is called. 
 * After res.end(), no more data can be written
 *
 */

/*** Q3 - What do you think will happen if res.end() is not called at all?
 * 
 * The client (browser/API tool) will hand indefinitely waiting for the response. 
 * The browser will show a loading spinner forever. 
 * The connection wiil stay open until it times out. 
 * NODE.js will keep the cconnection open, potentially causing memory leaks and resource exhaustion. 
 * This is a common bug in HTTP servers.
 *  
 */

/** Q4: Why do we use http.createServer() instead of just calling a function directly?
 * 
 * because:
 * http.createsServer() creates an actual HTTP servers that listens on a network port.
 * It properly handles the HTTP protocol (parsing requests, formatting responses).
 * It managees multiple concurrent connections, network events, and backpressure.
 * A simple function call cannot accept network requests form browser or API clients.
 * http.createServer() : integrates with Node.js event loop for asyn I/O.
 * 
 */

/** Q5: How can the server be made more resilient(or quickly recovering from tough situation) to such errors during development?
 * 
 * Answer:
 *   + step one: Add error handling for the server.
 *      - sample code: 
 *          server.on("error", (err)=>{console.error("Server error: ", err);});
 *   + step two: Handle request errors.
 *      - sample code:
 *          req.on('error', (err)=>{ 
 *              console.error("Request error: ", err);
 *              res.statusCode = 400;
 *              res.end("Not Good Request");
 *          });
 *   + Always ensure res.end() is called (use try/finally pattern)
 *   + set timeouts:
 *      - sample code: server.setTimeout(5000) // 5sec
 *   + Use nodemon for auto-restarting on crashed 
 *   + Add process error handlers:
 *      -sample code:
 *          process.on('uncaughtException', (err) =>{concole.error("UNCAUGHT execption: ", err);});
 * 
 */
