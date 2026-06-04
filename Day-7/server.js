// server ko start karna 
// server ko database se connect karna

require("dotenv").config()
// if you not use this above line it show undefine,means you can access this, how you acces by (process.env.MONGO_URI)

const app = require("./src/app") 

// const noteModel = require("./models/notes.model")

const connectTodb = require("./config/database")

connectTodb()

app.listen(3000,()=>{
    console.log("Server is Running on  Port 3000")
})