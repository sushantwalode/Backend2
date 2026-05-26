// first ham npm init -y ye server start karna hai
// uske baad npm install express karna hai

const express = require("express")

const app = express()

app.use(express.json()) // ye line isiliye likhi hai kyu ki hamara server utna capable nahi hai ki json data read kar sake isliye ham // app.use(express.json()) // ka use karte hai taki hamara server json data ko read kar sake
 
 const notes =[]

app.post("/notes",(req,res)=>{
    console.log(req.body); // eska data padhna hai to app.use karte hai taki hum json data ko read kar sake

  notes.push(req.body) // ye line isiliye likhi hai taki hamara server json data ko read kar sake aur usko notes array me push kar sake
    
    res.send("note created")
})

app.get("/notes",(req,res)=>{
    res.send(notes)
})

app.listen(3000,()=>{
    console.log("Server is running on a port");
    
})
// hello@sheriyans.com

// node server.js karenge to server start honga par jitne change honge code me to server ko vapas start karna padega iske liye hum (npx nodemon server.js) ka use karenge

// 3.4 Understanding what are APIs.

// 3.5 What is REST API.

// 3.6 Creating mini task with REST API.