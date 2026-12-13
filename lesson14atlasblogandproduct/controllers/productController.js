const fs = require('fs');
const path = require('path');
const Product = require("../models/Product");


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

        // user 1 request Delete Product Post > file delete
        // user 1 request Delete Product Post > ENOENT

        
        if(error.code !== "ENOENT"){
            console.log("File delete error: ",error.message);
        }
    }
}

const productController = {
    index:async(req,res)=>{
        try{
            const products = await Product.find().sort({createdAt: -1})

            res.render("products/index",{
                products,
            });
        }catch(error){
            console.leror(error);

            req.flash("error","Unable to load products");
            return res.redirect('/products');
        }
    },
    create:(req,res)=>{
        res.render("products/create");
    },
    store:async(req,res)=>{
        try{
            const {name, sku, price, quantity} = req.body;

            if(!name?.trim() || !sku?.trim() || price === undefined || quantity === undefined){
                await cleanupNewUpload(req.file ? `/uploads/products/${req.file.filename}` : null);

                req.flash("error","All product fields are required.");
                return res.redirect("/products/create");
            }

            if(!req.file){
                req.flash("error","Product image is required.");
                return res.redirect("/products/create");
            }

            const existingProduct = await Product.findOne({sku:sku.trim().toUpperCase()});

            if(existingProduct){
                await cleanupNewUpload(req.file ? `/uploads/products/${req.file.filename}` : null);

                req.flash("error","Product SKU already exists.");
                return res.redirect("/products/create");
            }

            await Product.create({
                name: name.trim(),
                sku: sku.trim().toUpperCase(),
                price: Number(price),
                quantity: Number(quantity),
                image: req.file ? `/uploads/products/${req.file.filename}` : null,
            })

            req.flash("success","Product created successfully");
            return res.redirect("/products");
        }catch(error){
            console.leror(error);
            
            await cleanupNewUpload(req.file ? `/uploads/products/${req.file.filename}` : null);

            req.flash("error", " Unable to create product.");
            return res.redirect('/products/create');
        }
    },
  
}
module.exports = productController;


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