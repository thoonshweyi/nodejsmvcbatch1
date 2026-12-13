const fs = require('fs');
const path = require('path');
const Blog = require("../models/Blog");


const UPLOAD_DIR = path.join(process.cwd(),"public","uploads");

const cleanupNewUpload = async (filePath)=>{
    if(!filePath || typeof filePath !== "string") return;

    if(!filePath.startsWith("/uploads/")){
        console.error("Skip unsafe path: ",filePath);
        return;
    }

    const absolutePath = path.join(process.cwd(),"public",filePath.replace(/^\/+/,""));

    if(!absolutePath.startsWith(UPLOAD_DIR)){
        console.log("Path outside uploads folder: ", absolutePath);
        return;
    }

    try{
        await fs.promises.unlink(absolutePath);
    }catch(error){
        // ENOENT = 'Error No Entry'
        
        // Posix Error Codes
        // #define ENOENT 2 // No such file or directory
        // #define EACCES 13 // Permission denied
        // #define EEXIST 17 // File exists

        // user 1 request Delete Blog Post > file delete
        // user 1 request Delete Blog Post > ENOENT

        
        if(error.code !== "ENOENT"){
            console.log("File delete error: ",error.message);
        }
    }
}

const blogController = {
    index:async(req,res)=>{
        try{
            const blogs = await Blog.find().populate("author","name email").sort({createdAt: -1})

            // populate("author","name") -> name
            // populate("author","name email") -> name email
            // populate("author","name email -_id") -> name email, except _id **

            // We can't mix Inclusive & Exclusive (exceipt _id)
            // populate("author","name email -role") -> x
            // populate("author","-password -role") -> _id name email createdAt updatedAt 

            res.render("blogs/index",{
                blogs,
            });
        }catch(error){
            console.leror(error);

            req.flash("error","Unable to load blogs");
            return res.redirect('/blogs');
        }
    },
    create:(req,res)=>{
        res.render("blogs/create");
    },
    store:async(req,res)=>{
        try{
            const {title, description} = req.body;
            if(!title?.trim() || !description?.trim()){
                await cleanupNewUpload(req.file ? `/uploads/blogs/${req.file.filename}` : null);

                req.flash("error","Title and description are required.");
                return res.redirect("/blogs/create");
            }

            if(!req.file){
                req.flash("error","Blog image is required.");
                return res.redirect("/blogs/create");
            }


            await Blog.create({
                title: title.trim(),
                description: description.trim(),
                image: req.file ? `/uploads/blogs/${req.file.filename}` : null,
                author: req.session.user.id
            })

            req.flash("success","Blog created successfully");
            return res.redirect("/blogs");
        }catch(error){
            console.leror(error);
            
            await cleanupNewUpload(req.file ? `/uploads/blogs/${req.file.filename}` : null);

            req.flash("error", " Unable to create blog.");
            return res.redirect('/blogs/create');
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