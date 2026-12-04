const http = require("http");
const server = http.createServer((req,res)=>{

    res.writeHead(200,{
        "Content-Type": "text/plain"
    });
    if (req.url === "/"){
        res.end("Welcome to Home Page")
    }
    else if (req.url === "/about"){
        res.end("Welcome to About Page")
    }
    else if (req.url === "/contact"){
        res.end("Welcome to Contact Page")
    }
    else if (req.url === "/student"){
        res.end("Welcome to Student Page")
    }else{
        res.writeHead(404);
        res.end("404- Page not found")
    }
});
server.listen(3000,()=>{
    console.log("Server running on port 3000")
})