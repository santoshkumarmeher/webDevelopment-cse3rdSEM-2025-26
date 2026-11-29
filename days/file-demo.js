const fs = require("fs");

fs.writeFile("student.txt", "Welcome to Node.js!", (err) => {

    if (err) {
        console.log("Error occurred");
        return;
    }

    console.log("File created successfully");

});