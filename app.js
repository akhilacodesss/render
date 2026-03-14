// import the express
const express = require ("express");

// import the .env variables
require("dotenv").config();

//import the connecttion
const connectDB = require("./config/db");
const userRoutes =  require("./routes/userRoutes")

// create the express app
const app = express();

// middleware tp parse the JSON data
app.use(express.json())

// connecting the databse
connectDB();

// use the routes
app.use("/" , userRoutes);

// read the port number from the .env

const PORT= process.env.PORT;

app.listen(PORT, () => {
    console.log("server is running at the port numver 5004")
}) 