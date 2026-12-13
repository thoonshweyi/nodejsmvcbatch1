require("dotenv").config();

const express = require("express");
var methodOverride = require('method-override')
const session = require("express-session");
var flash = require('connect-flash');

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const blogRoutes = require("./routes/blogRoutes");
const productRoutes = require("./routes/productRoutes");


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

// Main Route
app.use('/',authRoutes);

// Home Page Routes
app.get('/',(req,res)=>{
    res.redirect("/students");
});

// Routes
app.use('/students',studentRoutes);
app.use('/blogs', blogRoutes);
app.use('/products', productRoutes);

app.use((req,res)=>{
    return res.status(404).send("404 - Page not found");
});

// Error Handler Middleware
app.use((error,req,res,next)=>{
    if(error.code === "LIMIT_FILE_SIZE"){
        req.flash("error", "Image must not be larger than 2MB.");
        return res.redirect(req.get('referer') || "/");
    }

    // if(error.message === "Only JPG, JPEG, PNG and WEBP images are allowed."){
    //     req.flash("error", error.message);
    //     return res.redirect(req.get('referer') || "/");
    // }

    if(error.message === "FILE_TYPE_INVALID"){
        req.flash("error", "Only JPG, JPEG, PNG and WEBP images are allowed.");
        return res.redirect(req.get('referer') || "/");
    }

    console.error(error);

    req.flash("error", "Something went wrong.");
    return res.redirect(req.get('referer') || "/");
})

app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}. http://localhost:3000`);
});

// Express - 3 type of Middleware
    // (i) Regular Middleware, has 3 Parameters
        // eg: app.use(req,res,next)=>{....});

    // (ii) Router Handler Middleware, has 3 Parameters
            // app.get('/',(req,res,next)=>{ .... });

    // (iii) Error Handler Middleware, Must has 4 Parameters ****
            // app.use((error,req,res,next)=>{....});
