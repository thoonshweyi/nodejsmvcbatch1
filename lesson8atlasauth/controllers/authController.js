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
                return res.send("Email already exists.");
            }

            const hashedPassword = await bcrypt.hash(password,10);

            await User.create({
                name,
                email,
                password:hashedPassword,
                role
            });

            res.redirect("/login");
        }catch(error){
            return res.send(error.message);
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
                return res.send("Invalid email or password");
            }

            const isMatch = await bcrypt.compare(password,user.password);

            if(!isMatch){
                return res.send("Invalid email or password");
            }

            req.session.user = {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            };

            res.redirect("/students");
        }catch(error){
            return res.send(error.message);
        }
    },

    logout:(req,res)=>{
        req.session.destroy(()=>{
            return res.redirect("/login")
        });
    }

}

module.exports = authController;