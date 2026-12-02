const fs = require("fs");

fs.readFile("student.txt", "utf-8", (err,data)=>{
    if (err){
        console.log("File not found")
        return;
    }
    console.log("File created -",data);
})
