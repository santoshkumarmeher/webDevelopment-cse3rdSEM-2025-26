// const express = require("express"); 

// const app = express();
// const PORT = 3000;

// app.get("/",(req,res)=>{
//     res.send("Welcome to Express Server");
// })

// app.listen(PORT,()=>{
//     console.log("Server running at http://localhost:${POST}");
// })






const express = require("express"); 

const app = express();
const PORT = 3000;

app.get("/",(req,res)=>{
    res.send("Welcome to Express Server");
})
app.get("/About",(req,res)=>{
    res.send("Welcome to About ");
})
app.get("/Contact",(req,res)=>{
    res.send("Welcome to Contact ");
})

app.listen(PORT,()=>{
    console.log("Server running at http://localhost:${POST}");
})


// GET - READ
// POST - Create
// PUT - Update
// PATCH - Partial Update
// DELETE - Delete 



// const express = require("express"); 

// const app = express();
// // const PORT = 3000;

// app.get("/",(req,res)=>{
//     res.send("Welcome to Express Server");
// })
// app.post("/students",(req,res)=>{
//     res.send("New Student added");
// })
// app.put("/students",(req,res)=>{
//     res.send("Student updated");
// })
// app.delete("/student",(req,res)=>{
//     res.send("Student Deleted");
// })

// app.listen(3000,()=>{
//     console.log("Server running at http://localhost:${POST}");
// })

