const fs = require("fs");

fs.appendFile("student.txt", "\nLearning Express.js", (err) => {

    if (err) {
        console.log(err);
        return;
    }

    console.log("Data added successfully");

});