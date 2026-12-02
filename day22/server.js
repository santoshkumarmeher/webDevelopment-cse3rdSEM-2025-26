const http = require("http");
// Import the built-in HTTP muodule
const server = http.createServer((req,res)=>{
    // Create a server
    // req- request
    // res- response
    res.write("Welcome to my first nodejs Server");
    // Write contents into HTTP server
    res.end();
    // Finish the response and send it to the client
})
server.listen(3000,()=>{
    console.log("server is running at http://localhost:3000")
    // Start listening for request on port 3000
});

