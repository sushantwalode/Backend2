/*
server ko create karna
server ko config karnna
*/

const express = require("express")
const app = express()

app.use(express.json())

const notes = []

//Post notes
app.post("/notes",(req,res)=>{
    console.log(req.body);
    notes.push(req.body)

    console.log(notes);
    res.status(201).json({
        message:"Notes Created Successfully"
    })
})

//Get notes
app.get("/notes",(req,res)=>{

    res.status(200).json({
        message:"Notes Retrived Successfully",
        data:notes
    }) 
})

//Deleted notes
app.delete("/notes/:index",(req,res)=>{
    delete notes[req.params.index]
    res.status(200).json({
        message:"Notes Deleted Successfully"
    })
})

// Patch(only modified data updated) notes
app.patch("/notes/:index",(req,res)=>{
    notes[req.params.index].description = req.body.description
    res.status(200).json({
        message:"Notes Updated Successfully"
    })
})

module.exports = app