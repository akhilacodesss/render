// import the mongoose library
const mongoose = require("mongoose");

// function to connect the database

const connectDB = async() => {
    try{
        // connecting the mongodb using the mongodb url
        await mongoose.connect(process.env.MONGO_URL);
        console.log("mongodb connected successfully")
    } catch(error) {
        console.log("database connection error")
    }
}

// export the funciton
module.exports = connectDB