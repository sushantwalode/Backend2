// server ko start karna 
// database se connect karna

const app = require("./src/app")

const mongoose = require("mongoose")
 
function connectTodb(){
    mongoose.connect("mongodb+srv://sushant:Rf5TAv6OWatabkO9@cluster0.afcgdet.mongodb.net/Day-6")
    .then(()=>{
        console.log("Connected to Database")
    })
    // .then() -> means jab bhi database se connect ho jao to connectd to database show karo
}
connectTodb()

app.listen(3000,()=>{
    console.log("Server is Running on Port 3000")
})