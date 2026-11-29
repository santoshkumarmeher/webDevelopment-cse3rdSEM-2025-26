import http from "http";
const server = http.createServer((req, res) => {

    res.write("Welcome to My First Node.js Server!");

    res.end();

});

server.listen(3000, () => {

    console.log("Server running at http://localhost:3000");

});