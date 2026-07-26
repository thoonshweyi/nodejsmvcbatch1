require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
const PORT = process.env.PORT || 3001;

// Connect to Database
connectDB();

// View Engine
app.set('view engine',"ejs");

// Middleware
app.use(express.urlencoded({extended:true})); // Content Type: application/x-www-form-urlencoded, name=Mg+Mg&age=25
app.use(express.json()); // Content-Type: application/json, {"name": "Mg Mg","age":25}, req.body.name


// Routes
app.get('/',(req,res)=>{
    res.redirect("/students");
});

app.use('/students',studentRoutes);



app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}. http://localhost:3000`);
});