//import mongoose
const mongoose = require('mongoose')

//create Schema and model
const userSchema = new mongoose.Schema({
    username: {
        type : String,
        required : true
    },
    email: {
        type : String,
        required : true,
        unique : true
    },
    password: {
        type : String,
        required : true
    },
    role: {
        type: String,
        enum: ['admin', 'user', 'artist'], 
        default:'user'
    },
    profile: {
        type : String,
        default : ""
    },
    bio: {
        type : String,
       default: "KalaKendra user"
    }
})

module.exports = mongoose.model("users", userSchema)