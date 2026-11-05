const Blog = require("../models/Blog");

const blogController = {
    index:async(req,res)=>{
        try{
            const q = req.query.q?.trim() || "";
            console.log(q);

            const requestPage = Number.parseInt(req.query.page,10) || 1; // default 1, parseInt() is call global function, Number.parseInt(value, radix) is call Number object's static method.
            const currentPage = Number.isInteger(requestPage) && requestPage > 0 ? requestPage : 1; // default 1

            const limit = Number.parseInt(req.query.limit,10) || 5; // default 1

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

            const totalBlogs = await Blog.countDocuments(filter);

            const totalPages = Math.max(Math.ceil(totalBlogs/limit),1);

            const safeCurrentPage = Math.min(currentPage,totalPages);
            const skip = (safeCurrentPage - 1) * limit; // 1st page 5 [(1 - 1) * 5 = 0], 2nd page 5 [ (2 - 1) * 5 = 1 * 5 = 5] 

            const blogs = await Blog
            .find(filter)
            .sort({createdAt: -1})
            .skip(skip)
            .limit(limit);

            res.render("blogs/index",{
                blogs,
                q,
                totalBlogs,
                limit: limit,
                currentPage: safeCurrentPage,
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
        res.render("blogs/create");
    },
    store:async(req,res)=>{
        try{
            const {name,email,phone,course} = req.body;

            await Blog.create({
                name,
                email,
                phone,
                course
            })

            req.flash("success","Blog created successfully");
            return res.redirect("/blogs");
        }catch(error){
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect('/');
        }
    },
    show:async(req,res)=>{
        try{
            const blog = await Blog.findById(req.params.id);

            if(!blog){
                return res.send("Studet not found");
            }

            res.render("blogs/show",{
                blog
            });
        }catch(error){
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect('/');
        }
    },
    edit:async(req,res)=>{
        try{
            const blog = await Blog.findById(req.params.id);

            if(!blog){
                return res.send("Blog not found");
            }

            res.render("blogs/edit",{
                blog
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

            await Blog.findByIdAndUpdate(req.params.id,{
                name,
                email,
                phone,
                course
            })

            req.flash("success","Blog updated successfully");
            return res.redirect("/blogs");
        }catch(error){
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect(`/blogs/${req.params.id}/edit`);
        }
    },
    destroy:async(req,res)=>{
        try{
            const blog = await Blog.findByIdAndDelete(req.params.id);

            req.flash("success","Blog deleted successfully");
            return res.redirect("/blogs");
        }catch(error){
            // res.send(error.message)

            req.flash("error",error.message);
            return res.redirect(`/blogs/${req.params.id}/edit`);
        }
    },
}
module.exports = blogController;


// parseInt("09");
// 9
// parseInt("010");
// 10
// parseInt("0x10");
// 16
// Number.parseInt("09");
// 9
// Number.parseInt("010");
// 10
// Number.parseInt("0x10");
// 0