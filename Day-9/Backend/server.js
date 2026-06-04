// server ko satrt and database se connect karna 2 works

require("dotenv").config() 

const connectTodb = require("./config/database")
const app = require("./src/app")

connectTodb()


app.listen(3000,()=>{
    console.log("Server is Running on Port 3000")
}) 