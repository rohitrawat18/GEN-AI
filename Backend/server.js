require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")
const generateContent = require("./src/services/ai.service")

generateContent("Hello Gemini! What is an interview?")
connectToDB()
app.listen(3000,() =>{
    console.log("server is running on port 3000")
})

