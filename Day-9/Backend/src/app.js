// server ko create karna

const express = require("express")
const noteModel = require("../models/note.model")
const cors = require("cors")
const path = require("path")

const app = express() 

app.use(cors())
app.use(express.json()) // 1st Middleware
app.use(express.static("./public")) //2nd Middleware
/**
 * http://localhost:3000/assets/index-CSEjLNMX.js
 * http://localhost:3000/assets/index-BYqVbTGC.css
 * yaha tak backend ka code chalega/kya public folder ke ander assets nam ka folder hai/ fir c js ya css nam ki file exist karti hai haa karti hai
 */


/** 
 * POST /api/notes
 * create new note and save in mongodb
 * req.body = {title,description}
 */

app.post("/api/notes", async (req,res)=>{
    const { title,description } = req.body

     const note = await noteModel.create({
        title , description
     })
     res.status(201).json({
        message:"Notes Created Successfully",
        note,
     })
})

/**
 * GET /api/notes
 * Fetch all the data from the mongodb and send them in the response
 */
app.get("/api/notes", async (req,res)=>{
    const note = await noteModel.find()
// find() hamesh array hi return karegi and kis format data rahega array of object ke form me rahega

    res.status(200).json({
        message:"Fetched all data Successfully",
        note,
    })
})

/**
 * DELETE /api/notes
 * Delete note with the id from req.params
 */
app.delete("/api/notes/:id", async (req,res)=>{
    const id = req.params.id

    const note = await noteModel.findByIdAndDelete(id)

    res.status(200).json({
        message:"Notes Deleted Successfully",
        note,
    })
})

/**
 * PATCH /api/notes
 * update note of the description by id
 * req.body = {description}
 */
app.patch("/api/notes/:id", async (req,res)=>{
    const id = req.params.id
    const {description} = req.body

    const note = await noteModel.findByIdAndUpdate(id, {description})

    res.status(200).json({
        message:"Notes updated successsfully",
        note,
    })
})

console.log(__dirname) // jis bhi folder ke ander file hai vaha tak ka path show karta hai

app.use('*name',(req,res)=>{
    res.sendFile(path.join(__dirname, "..", "./public/assets/index.html"))
})
// eska matlab user ne galti se galat request kardi to wild card show karta hai 
module.exports = app
