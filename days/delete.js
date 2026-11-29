const fs = require("fs");

fs.unlink("student.txt", (err) => {

    if (err) {
        console.log("Unable to delete file");
        return;
    }

    console.log("File deleted successfully");

});