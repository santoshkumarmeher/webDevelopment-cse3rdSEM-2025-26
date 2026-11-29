const http = require("http");

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    if (req.url === "/") {

        res.end("Welcome to Home Page");

    }

    else if (req.url === "/about") {

        res.end("This is About Page");

    }

    else if (req.url === "/contact") {

        res.end("Contact Us");

    }

    else if (req.url === "/student") {

        res.end("Student Name: Rahul");

    }

    else {

        res.writeHead(404);
        res.end("404 - Page Not Found");

    }

});

server.listen(3000, () => {

    console.log("Server running on port 3000");

});