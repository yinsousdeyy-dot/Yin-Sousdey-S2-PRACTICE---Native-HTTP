import http from 'http';

const server = http.createServer((req,res)=>{
    console.log("A request was received!");
    res.end("Pong");
});

server.listen(3100, () =>{
    console.log("Warm-up 1 running on http://localhost:3100");
})