const express = require("express");
const cookieParser = require("cookie-parser")
const cors = require("cors")


const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials:true
}))


/** require alll the routes here */

const authRouter = require("./routes/auth.routes")



/*using all the rouths here */
app.use("/api/auth", authRouter)



module.exports = app