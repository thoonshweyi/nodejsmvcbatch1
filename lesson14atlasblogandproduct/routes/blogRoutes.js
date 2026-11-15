const express = require("express");

const router = express.Router();

const blogController = require("../controllers/blogController");

const {isAuth,isAdmin} = require("../middlewares/authMiddleware");
const {blogUpload} = require("../middlewares/uploadMiddleware");


// All blog routes require authentication
router.use(isAuth);

router.get("/",isAuth,blogController.index); // login user can view
router.get("/create",isAdmin,blogController.create); // admin only
router.post("/",isAdmin,blogUpload.single("image"),blogController.store); // admin only



module.exports = router;
