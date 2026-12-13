const express = require("express");

const router = express.Router();

const productController = require("../controllers/productController");

const {isAuth,isAdmin} = require("../middlewares/authMiddleware");
const {productUpload} = require("../middlewares/uploadMiddleware");


// All product routes require authentication
router.use(isAuth);

router.get("/",isAuth,productController.index); // login user can view
router.get("/create",isAdmin,productController.create); // admin only
router.post("/",isAdmin,productUpload.single("image"),productController.store); // admin only

module.exports = router;
