const http =require('http');


const PORT =3001;
const statusCode = 200;

const server =http.createServer((req,res)=>{
    console.log(`request received:${req.url}`);

    res.statusCode = statusCode;
    // set status code and headers
    res.setHeader('Content-Type', 'text/html');
    res.setHeader("x-powered-by", "Node.js");
    // send response Body
    res.end('Hello, World!');
});

server.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}, status: ${statusCode}`);
})