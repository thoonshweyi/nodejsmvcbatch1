require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3001;

// Connect to Database
connectDB();

// View Engine
app.set('view engine',"ejs");

// Routes
app.get('/',(req,res)=>{
    res.send("Home Page");
});

app.get('/about',(req,res)=>{
    res.render('about');
});

app.get('/contact',(req,res)=>{
    const username = "Kyaw Kyaw";
    res.render('contact',{
        username
    });
});

app.get('/profile',(req,res)=>{
    const title = "Node.js MVC Pro Class";
    const username = "Kyaw Kyaw";
    const students = ["Aung Aung","Maung Maung","Su Su"];

    res.render('profile',{
        title,
        username,
        students
    });
});

app.get('/products',(req,res)=>{
    const products = [
        {name: "Laptop",price: 1500000},
        {name: "Mouse",price: 25000},
        {name: "Keyboard",price: 50000},
    ]

    res.render('products',{
        products
    });
});


app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}. http://localhost:3000`);
});