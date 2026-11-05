require("dotenv").config();

const express = require("express");
var methodOverride = require('method-override')
const session = require("express-session");
var flash = require('connect-flash');

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");


const app = express();
const PORT = process.env.PORT || 3001;

// Connect to Database
connectDB();

// View Engine
app.set('view engine',"ejs");

// Middleware (must have above routes)
app.use(express.urlencoded({extended:true})); // Content Type: application/x-www-form-urlencoded, name=Mg+Mg&age=25
app.use(express.json()); // Content-Type: application/json, {"name": "Mg Mg","age":25}, req.body.name
app.use(express.static('public'));  // for css and ect.
app.use(methodOverride('_method'))

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: true,
        cookie: {
            maxAge: 1000 * 60 * 60 * 24, // 86,400,000 = 1 day, 1000 miliseconds per second x 60 seconds per minutes x 60 minutes per hour x 24 hours per day
            httpOnly: true
        }
    })
);

app.use(flash());

// Current User Global Variable by pass currentUser.name, currentUser.role
app.use((req,res,next)=>{
    res.locals.currentUser = req.session.user || null;
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
})

app.use('/',authRoutes);

// Routes 
app.get('/',(req,res)=>{
    res.redirect("/students");
});

app.use('/students',studentRoutes);


app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}. http://localhost:3000`);
});