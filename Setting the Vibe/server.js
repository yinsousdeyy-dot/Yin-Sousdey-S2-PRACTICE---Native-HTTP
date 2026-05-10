
import http from 'http';

const server = http.createServer((req,res)=>{

        res.statusCode = 404; // change from 200(OK) to 404(not OK); the color on localhost is red. 

        res.end("Success.");

});

server.listen(3000, ()=>{

    console.log("server running on http://localhost:3000");

});