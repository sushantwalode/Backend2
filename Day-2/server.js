const express = require("express")

const app = express() // server instance create karna

app.get('/',(req,res)=>{
    res.send("Hello World")
})

app.get("/about",(req,res)=>{
    res.send("This is a About Page")
})

app.get("/Home",(req,res)=>{
    res.send("This is a Home Page")
})

app.listen(3000) // server start karna


//  terminal me jaake node server.js likh ke run  //
//  npx nodemon server.js ->pehle esko install karo yehi command deke //  nodemon se server automatically restart ho  jayega jab bhi code me changes karoge to  //
// npm packet manager hai jo ki (node filename.js) ke liye use hota hai 
// and npx packet executer hota hai  this is a difference//

// 3.1 What are server -> listen karne wala program hota hai jo ki client ke request ko receive karta hai aur uska response deta hai.
// npm init -y --> means ham ek node js application create karne wale hai

// 3.2 Program server to response to. users -> jab bhi client server ko request bhejta hai to server uska response deta hai. yaha pe humne 3 route banaye hai / , /about , /home . jab bhi client in route pe request bhejega to server uska response dega. yaha pe humne simple text response diya hai. but aap html , json , xml etc bhi response me de sakte ho. 

// 3.3 Deploy server -> jab bhi aap apne server ko internet pe available karna chahte ho to aapko apne server ko deploy karna hota hai. iske liye aap cloud service provider ka use kar sakte ho jaise ki heroku , aws , google cloud etc. aap apne server ko deploy karne ke baad uska url milega jiske through aap apne server ko access kar sakte ho.

// 3.4 Understanding what are APIs.

// 3.5 What is REST API.

// 3.6 Creating moni Project with REST API.
 


