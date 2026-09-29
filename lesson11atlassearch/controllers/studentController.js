const Student = require("../models/Student");

const studentController = {
    index:async(req,res)=>{
        try{
            const q = req.query.q?.trim() || "";
            console.log(q);

            const filter = q ? {
                $or:[
                    {
                        name:{
                            $regex: q,
                            $options: "i"
                        }
                    },
                    {
                        email:{
                            $regex: q,
                            $options: "i"
                        }
                    },
                    {
                        phone:{
                            $regex: q,
                            $options: "i"
                        }
                    },
                    {
                        course:{
                            $regex: q,
                            $options: "i"
                        },
                    }
                ]
            } :{};

            const students = await Student.find(filter).sort({createdAt: -1});

            res.render("students/index",{
                students,
                q
            });
        }catch(error){
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect('/');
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

            req.flash("success","Student created successfully");
            return res.redirect("/students");
        }catch(error){
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect('/');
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
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect('/');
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
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect('/');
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

            req.flash("success","Student updated successfully");
            return res.redirect("/students");
        }catch(error){
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect(`/students/${req.params.id}/edit`);
        }
    },
    destroy:async(req,res)=>{
        try{
            const student = await Student.findByIdAndDelete(req.params.id);

            req.flash("success","Student deleted successfully");
            return res.redirect("/students");
        }catch(error){
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect(`/students/${req.params.id}/edit`);
        }
    },
}
module.exports = studentController;