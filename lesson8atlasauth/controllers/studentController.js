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
    },
    show:async(req,res)=>{
        try{
            const student = await Student.findById(req.params.id);

            if(!student){
                return res.send("Studet not found");
            }

            res.render("students/show",{
                student
            });
        }catch(error){
            res.send(error.message)
        }
    },
    edit:async(req,res)=>{
        try{
            const student = await Student.findById(req.params.id);

            if(!student){
                return res.send("Studet not found");
            }

            res.render("students/edit",{
                student
            });
        }catch(error){
            res.send(error.message)
        }
    },
    update:async(req,res)=>{
        try{
            const {name,email,phone,course} = req.body;

            await Student.findByIdAndUpdate(req.params.id,{
                name,
                email,
                phone,
                course
            })

            return res.redirect("/students");
        }catch(error){
            res.send(error.message)
        }
    },
    destroy:async(req,res)=>{
        try{
            const student = await Student.findByIdAndDelete(req.params.id);

            return res.redirect("/students");
        }catch(error){
            res.send(error.message)
        }
    },
}
module.exports = studentController;