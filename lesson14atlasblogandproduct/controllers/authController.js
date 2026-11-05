const bcrypt = require("bcryptjs");
const User = require("../models/User");

const authController = {
    registerPage: (req,res)=>{
        return res.render("auth/register");
    },

    register: async(req,res)=>{
        try{
            const {name,email,password,role} = req.body;
            const existingUser = await User.findOne({email});

            if(existingUser){
                // return res.send(existingUser)
                // return res.send("Email already exists.");

                req.flash('error',"Email already exists");
                return res.redirect("/register");
            }

            const hashedPassword = await bcrypt.hash(password,10);

            await User.create({
                name,
                email,
                password:hashedPassword,
                role
            });

            req.flash("success","Register success. Please login.");
            res.redirect("/login");
        }catch(error){
            req.flash("error",error.message);
            res.redirect("register");
        }
    },

    loginPage: (req,res)=>{
        return res.render("auth/login");
    },

    login: async(req,res)=>{
        try{
            const {email,password} = req.body;
            const user = await User.findOne({email});
            
            if(!user){
                // return res.send("Invalid email or password");

                req.flash('error',"Invalid email or password");
                return res.redirect("/login");
            }

            const isMatch = await bcrypt.compare(password,user.password);

            if(!isMatch){
                // return res.send("Invalid email or password");

                req.flash('error',"Invalid email or password");
                return res.redirect("/login");
            }

            req.session.user = {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            };

            req.flash("success","Login success");
            res.redirect("/students");
        }catch(error){
            // return res.send(error.message);

            req.flash("error",error.message);
            res.redirect("/login");
        }
    },

    logout:(req,res)=>{
        req.session.destroy(()=>{
            return res.redirect("/login")
        });
    }

}

module.exports = authController;