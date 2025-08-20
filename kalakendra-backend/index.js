//import dotenv file
require('dotenv').config()

//1. import express
const express = require('express')

//5. import cors
const cors = require('cors')

//8. import express
const route = require('./router/route')

//import db
const db = require('./config/db')

// //import appMiddleware
// const appMiddleware = require('./middlewares/appMiddleware')

//2. Create a server app using express
const kalaSerever = express()

//6. implementing cors
kalaSerever.use(cors())

//7. implementing middleware
kalaSerever.use(express.json()) //Returns middleware that only parses json
// kalaSerever.use(appMiddleware)
kalaSerever.use(route)

//3. Define post
PORT = 3000 || process.env.PORT

//4. Serever Listen
kalaSerever.listen(PORT, ()=>{
    console.log("Kala Server Listening on the port", PORT);
})