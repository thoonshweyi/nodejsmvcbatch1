const Student = require("../models/Student");

const studentController = {
    index:async(req,res)=>{
        try{
            const students = await Student.find().sort({createdAt: -1});

            res.render("students/index",{
                students
            });
        }catch(error){
            res.send(error.message)
        }
    },
    create:(req,res)=>{
        res.render("students/create");
    },
    store:async(req,res)=>{
        try{
            const {name,email,phone,course} = req.body;

            await Student.create({
                name,
                email,
                phone,
                course
            })

            return res.redirect("/students");
        }catch(error){
            res.send(error.message)
        }
    }
}
module.exports = studentController;