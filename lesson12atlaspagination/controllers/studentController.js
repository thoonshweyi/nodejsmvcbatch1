const Student = require("../models/Student");

const studentController = {
    index:async(req,res)=>{
        try{
            const q = req.query.q?.trim() || "";
            console.log(q);

            const page = parseInt(req.query.page) || 1; // default 1
            const limit = parseInt(req.query.limit) || 5; // default 1
            const skip = (page - 1) * limit; // 1st page 5 [(1 - 1) * 5 = 0], 2nd page 5 [ (2 - 1) * 5 = 1 * 5 = 5] 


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

            const totalStudents = await Student.countDocuments(filter);

            const students = await Student
            .find(filter)
            .sort({createdAt: -1})
            .skip(skip)
            .limit(limit);

            const totalPages = Math.ceil(totalStudents/limit);

            res.render("students/index",{
                students,
                q,
                totalStudents,
                limit: limit,
                currentPage: page,
                totalPages,
                query: req.query // for up coming page Query String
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