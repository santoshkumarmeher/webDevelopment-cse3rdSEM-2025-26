const fs = require("fs");

fs.appendFile("student.txt", "\nLearning Nodejs ", (err)=>{
    if (err){
        console.log(err);
        return;
    }
    console.log("Data added");
})
