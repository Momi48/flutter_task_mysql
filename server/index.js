const express = require("express")
const mysqlPool = require("./config/db")
const userRoutes = require("./routes/user")

const app = express()


app.use(express.json())
mysqlPool.query("SELECT 1").then(() => {
    console.log("MYSQL Connected")
})
app.use(userRoutes)

app.listen(3000,'',()=> {
    console.log("server started ")
})