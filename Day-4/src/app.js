/*
-server ko create karna
-server ko config karna

*/

const express = require("express")

const app = express() //server create ho jata hai

app.use(express.json()) //middilware use karna padta hai taki hum json data bhej sake server ko

const notes = [
    // {
    //     title:"test title 1",
    //     description:"test description 1"
    // }
]

app.get("/",(req,res)=>{
    res.send("Hello Backend 2")
})

//Postman me data bhejne ke liye hume express.json() middleware use karna padta hai taki hum json data bhej sake server ko

//Post notes
app.post("/notes",(req,res)=>{ 
    console.log(req.body);

    notes.push(req.body)
    console.log(notes);
    
    res.send("notes created")
}) //post request banayi taki data bheja ja sake server ko

// Get notes
app.get("/notes",(req,res)=>{
    res.send(notes)
})

// DELETE notes
/*request.params */
/*delete/notes/:index */
app.delete("/notes/:index",(req,res)=>{
    delete notes[req.params.index]; // : used for dynamic route
    // req.param ham tab use karte hai jab data kam hota hai aur req.body ham tab use karte hai jab data jyada hota hai 
    res.send("Notes Deleted Successfully")
})

// PATCH /notes/:index //
/* req.body = {description:-"sample modified description"} */
app.patch("/notes/:index",(req,res)=>{
    notes[req.params.index].description = req.body.description
    res.send("Notes Updated Successfully")
})

module.exports = app // server ko export karna taki use kar sake kisi or file me