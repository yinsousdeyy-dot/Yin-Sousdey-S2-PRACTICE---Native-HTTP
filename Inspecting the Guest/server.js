

import http from 'http';

const server = http.createServer((req,res)=>{

        // use console log to print: 
        
        // log req.url 
        console.log("request URL", req.url);

        // log req.method
        console.log("request method ", req.method);

        res.end("Check your terminal to see the request details.");
    
});

server.listen(3000, ()=>{

    console.log("server running on http://localhost:3000");

});

//  req.url will show: The Output: "undefined"
//  because the req.url property contains the path portion 
//  of the URL that comes after the domain name and port.
//  but there is nothing to be come after port(3000) then it must be undefined.