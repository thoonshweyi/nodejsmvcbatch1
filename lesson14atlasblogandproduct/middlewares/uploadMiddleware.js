const multer = require('multer');
const path = require('path');
const fs = require('fs');

const createUpload = (folderName)=>{
    //=> Upload Image
    const uploadDir = path.join(process.cwd(),"public","uploads",folderName); // current working directory, C:\Users\Username\

    if(!fs.existsSync(uploadDir)){
        fs.mkdirSync(uploadDir,{recursive:true}); // false(default) Only create ONE folter level, true Create parent folders automatically
    }


	// multer storage // My Family @ Photo 2026!!.jpg to 1773330136527-my-family-photo-2026.jpg
	const storage = multer.diskStorage({
		destination: (req, file, cb) =>{ 
			cb(null, uploadDir)
		},

		filename: function (req, file, cb) {
			const ext = path.extname(file.originalname).toLowerCase(); //photo.JPG to .jpg
			// const uniquename = file.originalname // family @ photo 2026!!.JPG 
			// 						.replace(ext,"") // Remove .jpg
			// 						.toLowerCase() // my family @ photo 2026!!
			// 						.replace(/[^\w\s-]/g,"") // Remove Special Character, my family photo 2026, [^w] letters,+numbers+underscore , \s space
			// 						.replace(/[\s_-]/g,"-") // my-family-photo-2026
			// 						.replace(/^-+|-+$/g,""); // trim leading and ending dashes, my-family-photo-2026, /g remove all matches, "hello!!!", replace("!","") => "hello!!", "hello!!!".replace(/!/g,"") = "hello"
			// const uniqueSuffix = `${Date.now()}-${uniquename}${ext}`;

			const uniquename = [Date.now(), Math.round(Math.random() * 1e9)].join("-"); // 1e9 Scientific Notation in javascipt 1 x 10^9 = 1,000,000,000 (1B)
			const uniqueSuffix = `${file.originalname}-${uniquename}${ext}}`;


			cb(null, uniqueSuffix);
		}
	});

	// allow only image file
	function fileFilter (req, file, cb){
		// console.log(file.mimetype); // image/png, image/jpeg

		// if(!file.mimetype.startsWith('image/')){
		// 	// return cb(null,false);
		// 	return  cb(new Error('Only image files are allowed'),false);
		// }

		// cb(null, true);
	
	
		const allowMimeTypes = ["image/jpeg","image/png","image/jpg"];

		const allowExtesions = [".jpeg",".jpg", ".png", ".webp"];
		const extension = path.extname(file.originalname).toLocaleLowerCase();

		const mimeTypeAllowed = allowMimeTypes.includes(file.mimetype);
		const extensionAllowed = allowExtesions.includes(extension);

		if(!mimeTypeAllowed || !extensionAllowed){
			// return  cb(new Error('Only JPG, JPEG, PNG and WEBP images are allowed.'),false); // Reject file with error
			const FILE_TYPE_ERROR = "FILE_TYPE_INVALID";
			return  cb(new Error(FILE_TYPE_ERROR),false);
		}
		cb(null, true);
	}


	return multer({
		storage,
		fileFilter,
		limits: {
			fileSize: 2 * 1024 * 1024  // 2MB // 1KB 1024 bytes, 1MB = 1024 x 1024 bytes, 2 (MB) = 2 x 1024 (KB per MB) x 1024 (bytes per KB) = 3,145,728
		}
	});

};





const blogUpload = createUpload('blogs');
const productUpload = createUpload('products');

module.exports = {
    blogUpload,
    productUpload,
};
