// server ko create karna
// server ko config karna

const express = require("express")

const noteModel = require("../models/notes.model")

const app = express()

app.use(express.json())

/*
* - POST / notes
* - req.body =>{title,description}
*/

app.post("/notes", async (req,res)=>{
    const {title , description} = req.body 

// async -> means this function has some work that takes time.
// await -> means wait for this line to finish before moving to next


    const note = await noteModel.create({
        title , description
    }) 
     // note create hoga and data stored hoga mumbai wale database ke andar.

    res.status(201).json({
        message: "Note created successfully",
        note,
    })
   
})
  
module.exports = app 
