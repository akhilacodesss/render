// impport the mongoose
const mongoose = require("mongoose");

// creating the schema
const userSchema = new mongoose.Schema ({
    // name
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true
    }
}, {timestamps: true} );

// create the model
const User= mongoose.model("students" , userSchema)
module.exports= User;