const fs = require("fs");

fs.writeFile("student.txt", "Welcome to Node.Js", (err)=>{
    if (err){
        console.log("Error occured")
        return;
    }
    console.log("File created")
})